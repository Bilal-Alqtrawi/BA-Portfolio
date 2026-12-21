import profile from "../images/bilal.jpeg";

// The outline follows the original 1200 × 1600 portrait in its own coordinates.
// Keep the lighting inside the silhouette as the billboard resizes.
const outline = `M191 1050 Q234 900 227 843 Q221 811 237 790 L256 760 263 751
 Q268 715 313 670 Q334 655 361 654 L370 653 391 657 400 642 412 635
 Q436 640 453 636 L464 628 Q472 628 474 636 L502 629 514 615
 Q507 581 525 581 L527 555 Q512 554 508 533 L504 513
 Q502 496 508 486 Q512 479 526 491 L529 435 529 419 533 406 540 394
 547 389 553 378 560 372 566 364 574 358 580 349 586 345
 596 344 603 336 611 335 617 337 624 342 633 339 644 336 653 337
 663 335 673 338 682 342 694 351 696 358 709 362 715 369
 723 373 734 383 738 394 738 409 741 423 744 430 741 435
 743 435 739 449 735 455 736 464 728 484 718 510 711 537
 Q731 521 729 545 Q726 564 711 582 Q704 590 689 592
 Q678 627 652 652 Q668 692 646 698 L681 709 708 722
 Q749 736 761 773 L785 836 795 872 Q843 908 858 968 L942 1050 Z`;

export default function Portrait() {
  return (
    <svg className="portrait" viewBox="163 294 924 744" aria-hidden="true">
      <defs>
        <path id="outline" d={outline} />
        <clipPath id="silhouette"><use href="#outline" /></clipPath>
        <linearGradient id="key-light" x1="0" y1="0" x2="1" y2="0.25">
          <stop stopColor="#ff0c13" />
          <stop offset=".37" stopColor="#ff0c13" stopOpacity=".42" />
          <stop offset=".72" stopColor="#ff0c13" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="shade" x1="0" y1="0" x2=".93" y2=".2">
          <stop stopColor="#070709" stopOpacity=".98" />
          <stop offset=".65" stopColor="#070709" stopOpacity="0" />
          <stop offset=".86" stopColor="#070709" stopOpacity=".58" />
          <stop offset="1" stopColor="#070709" />
        </linearGradient>
        <filter id="soft-light" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="16" />
        </filter>
        <filter id="rim-light"><feGaussianBlur stdDeviation="2.6" /></filter>
      </defs>
      <g clipPath="url(#silhouette)">
        <image href={profile} width="1200" height="1600" />
        <use href="#outline" fill="url(#shade)" />
        <g fill="none" stroke="url(#key-light)">
          <use href="#outline" strokeWidth="46" filter="url(#soft-light)" />
          <use href="#outline" strokeWidth="9" filter="url(#rim-light)" />
        </g>
      </g>
    </svg>
  );
}
