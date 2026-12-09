export function throttle(fn : (...args : any[]) => any, delay : number) {
    let isThrottled = false;

    return function (this: any, ...args : Parameters<typeof fn>) {
        if (isThrottled)
            return;

        fn.apply(this, args);
        isThrottled = true;

        setTimeout(() => {
            isThrottled = false;
        }, delay);
    };
}