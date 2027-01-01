export const Button_Primary = (props) => (
  <button class={`h-12 md:h-13.5  pr-1 pb-1 select-none`} onClick={props.onClick}>
    <div
      class={`w-full  h-full p-3.5 flex justify-center items-center text-[12px] uppercase tracking-[2px] font-medium 
${
  props.disable
    ? "  text-titanium-slate bg-muted-bone shadow-[4px_4px_0px_0px_#7b8086] cursor-not-allowed "
    : " bg-viridian-lime hover:bg-dark-micro-rule hover:text-viridian-lime text-noir-absolu shadow-[4px_4px_0px_0px_#0a0c0e] cursor-pointer "
}`}
    >
      {props.children}
    </div>
  </button>
);

export const Button_Primary_critical = (props) => (
  <button class="h-12 md:h-13.5  pr-1 pb-1 select-none" onClick={props.onClick}>
    <div
      class={`w-full  h-full p-3.5 flex justify-center items-center text-[12px] uppercase tracking-[2px] font-medium bg-rouge-opera hover:bg-muted-bone hover:text-rouge-opera text-alabaster-ivory shadow-[4px_4px_0px_0px_#d5d2c9]  hover:shadow-[4px_4px_0px_0px_#9e1620] cursor-pointer`}
    >
      {props.children}
    </div>
  </button>
);

export const Button_Secondary = (props) => (
  <button class="h-11 md:h-12  select-none" onClick={props.onClick}>
    <div
      class={`w-full  h-full p-3.5 flex justify-center items-center text-[12px] uppercase tracking-[2px] font-medium border border-noir-absolu
${
  props.disable
    ? "  text-titanium-slate bg-muted-bone cursor-not-allowed "
    : " bg-alabaster-ivory hover:bg-dark-micro-rule hover:text-alabaster-ivory text-noir-absolu  cursor-pointer "
}`}
    >
      {props.children}
    </div>
  </button>
);

export const Button_Secondary_lime = (props) => (
  <button class="h-11 md:h-12  select-none" onClick={props.onClick}>
    <div
      class={`w-full  h-full p-3.5 flex justify-center items-center text-[12px] uppercase tracking-[2px] font-medium border border-noir-absolu
${
  props.disable
    ? "  text-titanium-slate bg-muted-bone cursor-not-allowed "
    : " bg-viridian-lime hover:bg-dark-micro-rule hover:text-viridian-lime text-noir-absolu  cursor-pointer "
}`}
    >
      {props.children}
    </div>
  </button>
);

export const Button_Secondary_critical = (props) => (
  <button class="h-11 md:h-12   select-none">
    <div
      class={`w-full h-full p-3.5 flex justify-center items-center text-[12px] uppercase tracking-[2px] font-medium bg-rouge-opera hover:bg-muted-bone hover:text-rouge-opera text-alabaster-ivory cursor-pointer border border-noir-absolu`}
    >
      {props.children}
    </div>
  </button>
);

export const Link = (props) => (
  <a
    class={`px-4.5 pt-1 text-[14px] select-none capitalize font-normal ${props.disable ? "bg-muted-bone text-utility-graphite cursor-not-allowed" : "bg-none hover:bg-viridian-lime text-noir-absolu  cursor-pointer"}
`}
    href={props.disable ? "" : props.href}
  >
    {props.children}
  </a>
);

export const Container = (props) => (
  <div class={`pr-1 pb-1 h-full w-full`}>
    <div
      class={` shadow-[4px_4px_0px_0px_#0a0c0e] border-noir-absolu border bg-white  h-full w-full flex flex-col`}
    >
      {props.head && (
        <div class={`bg-alabaster-ivory border-b border-noir-absolu py-3.5 px-3.5  `}>
          {props.head}
        </div>
      )}
      <div class={`py-3.5 px-3.5  md:py-4 md:px-4 text-wrap w-full flex-1 `}>{props.children}</div>
    </div>
  </div>
);

export const InputEmail = (props) => (
  <div class="h-11 md:h-12  select-none">
    <input
      type="email"
      name={props.name}
      value={props.value}
      onInput={props.onInput}
      placeholder={props.placeholder}
      required={props.required}
      ref={props.ref}
      class={`${props.class} w-full  h-full p-3.5 flex justify-center items-center text-[14px] tracking-[2px] font-medium border border-noir-absolu bg-alabaster-ivory  text-noir-absolu outline-0`}
    ></input>
  </div>
);

export const InputNumber = (props) => (
  <div class="h-11 md:h-12  select-none">
    <input
      type="number"
      name={props.name}
      value={props.value}
      onInput={props.onInput}
      placeholder={props.placeholder}
      required={props.required}
      ref={props.ref}
      maxLength={props.len}
      max={props.max}
      inputMode="numeric"
      class={`${props.class} w-full  h-full p-3.5 flex justify-center items-center text-[14px] tracking-[2px] font-medium border border-noir-absolu bg-alabaster-ivory  text-noir-absolu outline-0`}
    ></input>
  </div>
);
