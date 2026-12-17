def bkt_update(p_L, correct, G=0.2, S=0.1, T=0.15):
    if correct:
        posterior = (p_L * (1 - S)) / (p_L * (1 - S) + (1 - p_L) * G)
    else:
        posterior = (p_L * S) / (p_L * S + (1 - p_L) * (1 - G))
    return posterior + (1 - posterior) * T


if __name__ == "__main__":
    p = 0.3
    for answer in [True, True, False, True, True, True]:
        p = bkt_update(p, answer)
        print(f"correct={answer}  mastery={p:.3f}")