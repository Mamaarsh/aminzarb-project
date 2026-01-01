import numpy as np
import matplotlib.pyplot as plt

t = np.linspace(-2, 8, 1000)

def x(t):
    return np.exp(-0.5 * t) * (t >= 0)

def u(t):
    return 1.0 * (t >= 0)

student_id_end = 593
t0 = student_id_end / 100

x_t = x(t)
y_t = x(t - t0) * u(t - t0)

plt.figure(figsize=(12, 6))

plt.plot(t, x_t, 'b-', linewidth=2, label='x(t)')
plt.plot(t, y_t, 'r-', linewidth=2, label=f'y(t) = x(t-{t0})·u(t-{t0})')

plt.title('Signals x(t) and y(t)')
plt.xlabel('Time (t)')
plt.ylabel('Amplitude')
plt.grid(True, alpha=0.3)
plt.legend()
plt.axhline(y=0, color='k', linewidth=0.5)
plt.axvline(x=0, color='k', linewidth=0.5)

plt.axvline(x=t0, color='g', linestyle='--', alpha=0.7, label=f'Time shift t={t0}')
plt.legend()

plt.xlim(-2, 8)
plt.tight_layout()
plt.show()

print(f"Time shift based on student ID (593): t0 = {t0}")








