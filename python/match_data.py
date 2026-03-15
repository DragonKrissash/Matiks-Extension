import statistics
from collections import defaultdict
from match_json import get_data
# load json
data=get_data()
game = data["data"]["getGameDetailedAnalysis"]["game"]
questions = data["data"]["getGameDetailedAnalysis"]["questions"]

leaderboard = {p["userId"]: p for p in game["leaderBoard"]}

players = list(leaderboard.keys())

# containers
player_times = defaultdict(list)
topic_times = {p: defaultdict(list) for p in players}
topic_counts = {p: defaultdict(int) for p in players}

# parse questions
for q in questions:
    preset = q["question"]["presetIdentifier"]
    
    if "ADD" in preset:
        topic = "addition"
    elif "MULT" in preset:
        topic = "multiplication"
    elif "DIV" in preset:
        topic = "division"
    elif "SUB" in preset:
        topic = "subtraction"
    else:
        topic = "mixed"
    
    for t in q["avgTimes"]:
        uid = t["userId"]
        time_ms = t["questionAvgTime"]
        time_sec = time_ms / 1000
        
        player_times[uid].append(time_sec)
        topic_times[uid][topic].append(time_sec)
        topic_counts[uid][topic] += 1

# function to compute weak topics
def find_weak_topics(uid):
    topic_avg = {t: statistics.mean(times) for t, times in topic_times[uid].items()}
    worst = sorted(topic_avg.items(), key=lambda x: x[1], reverse=True)
    return worst

# print analysis
for uid in players:
    stats = leaderboard[uid]
    
    print("\n===============================")
    print(f"Player: {uid}")
    print("===============================")
    
    print("Rank:", stats["rank"])
    print("Correct:", stats["correct"])
    print("Points:", stats["totalPoints"])
    print("Rating Change:", stats["ratingChange"])
    
    avg_time = statistics.mean(player_times[uid])
    print(f"Average Time: {avg_time:.2f} sec")
    
    print("\nTopic Performance:")
    for topic, times in topic_times[uid].items():
        avg = statistics.mean(times)
        print(f"{topic}: {avg:.2f} sec (questions: {len(times)})")
    
    weak = find_weak_topics(uid)
    
    print("\nWeak Topics (slowest):")
    for topic, t in weak[:3]:
        print(f"{topic} -> {t:.2f} sec")
