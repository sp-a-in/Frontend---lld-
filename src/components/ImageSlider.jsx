import React from "react";
export function ImageSlider() {

    let images = [
        "https://imgs.search.brave.com/9mIwC0X2WROgtefirtpXrrO3THDGqOtEcf4nMCq0fdE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNTEv/NDkwLzgxMy9zbWFs/bC9sZXR0ZXItcy1m/b250LW9yYW5nZS1m/cmFtZS11cHBlcmNh/c2UtZm9yLWNoaWxk/cmVuLXRveS1sZWFy/bmluZy1vbi1zb2xp/ZC1iYWNrZ3JvdW5k/LXBob3RvLkpQRw",
        "https://imgs.search.brave.com/M_yJq4iZSrGKWRsQY3AmimFkzPN-t7V_aPl1KfmXn44/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMuYm9yZWRwYW5k/YS5jb20vYmxvZy93/cC1jb250ZW50L3Vw/bG9hZHMvMjAyNS8w/Mi93aWxkbGlmZS1w/aG90b2dyYXBoeV93/aWRlLVdpZGVJbWFn/ZV8xNi05LTY3YTM3/YTgyNjJhZmIuanBn",
        "https://imgs.search.brave.com/YrZxYJb41yDcq-B_A_1Oz1gLnzWhpdY7V8kXiBNXqD8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly91cGxv/YWQud2lraW1lZGlh/Lm9yZy93aWtpcGVk/aWEvY29tbW9ucy9i/L2I2L1dpbGRsaWZl/X3Bob3RvZ3JhcGhl/ci5qcGc"
    ]
    
    let [index, setIndex] = React.useState(0);

    let onDecrement = () => {
        if(index > 0) {
            setIndex(index - 1);
        } else {
            setIndex(images.length - 1);
        }
    }

    let onIncrement = () => {
        if(index < images.length - 1) {
            setIndex(index + 1);
        } else {
            setIndex(0);
        }
    }

    return (
        <>
            <div className="flex items-center space-x-4">
                <div className="cursor-pointer" onClick={onDecrement}>{"<"}</div>
                <img src={images[index]} className="h-200" w-2000/>
                <div className="cursor-pointer" onClick={onIncrement}>{">"}</div>
            </div>
        </>
    )
}