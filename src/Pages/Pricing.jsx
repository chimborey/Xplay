import React from 'react'

const Pricing = () => {
      return (
            <section className='w-full pt-14'>
                  <div className='container'>
                        <div class="flex items-center justify-center gap-24 h-screen flex-col">
                              <p className='font-text text-4xl text-black' data-aos='zoom-in' data-aos-duration='1200'>Pricing</p>
                              <div class="flex gap-24">
                                    <div class="border border-gray-300 rounded-[20px] p-[clamp(20px,2.5vw,30px)] flex flex-col justify-between w-[310px] bg-white transition-transform ease-in-out duration-700 delay-200 opacity-100 translate-x-0" data-aos='fade-right' data-aos-duration='1200'>
                                          <div class="space-y-[clamp(8px,2.5vw,10px)]">
                                                <div class="flex gap-2 items-center">
                                                      <span class="font-bold text-black text-[clamp(30px,2.5vw,45px)]">$95</span>
                                                      <span class="line-through text-gray-500 text-[clamp(15px,2.5vw,20px)]">$100</span>
                                                </div>
                                                <div class="space-y-[clamp(15px,2.5vw,20px)]">
                                                      <div class="space-y-2.5">
                                                            <h1 class="font-semibold text-[clamp(20px,2.5vw,27px)]">Commercial</h1>
                                                            <p class="text-gray-500 text-[clamp(12px,2.5vw,15px)]">For most businesses that want to optimize web queries</p>
                                                      </div>
                                                      <ul class="space-y-2.5">
                                                            <li class="flex items-center gap-2.5">
                                                                  <div class="rounded-full w-[18px] h-[18px] bg-green-500 flex items-center justify-center text-white text-xs font-bold">✔</div>
                                                                  <span class="text-gray-600 text-base">Customer Panel</span>
                                                            </li>
                                                            <li class="flex items-center gap-2.5">
                                                                  <div class="rounded-full w-[18px] h-[18px] bg-green-500 flex items-center justify-center text-white text-xs font-bold">✔</div>
                                                                  <span class="text-gray-600 text-base">Admin Panel</span>
                                                            </li>
                                                            <li class="flex items-center gap-2.5">
                                                                  <div class="rounded-full w-[18px] h-[18px] bg-green-500 flex items-center justify-center text-white text-xs font-bold">✔</div>
                                                                  <span class="text-gray-600 text-base">Mega Menu</span>
                                                            </li>
                                                            <li class="flex items-center gap-2.5">
                                                                  <div class="rounded-full w-[18px] h-[18px] bg-green-500 flex items-center justify-center text-white text-xs font-bold">✔</div>
                                                                  <span class="text-gray-600 text-base">Quick View</span>
                                                            </li>
                                                            <li class="flex items-center gap-2.5">
                                                                  <div class="rounded-full w-[18px] h-[18px] bg-green-500 flex items-center justify-center text-white text-xs font-bold">✔</div>
                                                                  <span class="text-gray-600 text-base">Quick Order</span>
                                                            </li>
                                                            <li class="flex items-center gap-2.5">
                                                                  <div class="rounded-full w-[18px] h-[18px] bg-green-500 flex items-center justify-center text-white text-xs font-bold">✔</div>
                                                                  <span class="text-gray-600 text-base">Live Message</span>
                                                            </li>
                                                      </ul>
                                                      <div class="bg-green-500 text-white rounded-full flex items-center justify-center py-1 px-4 w-min text-sm font-medium">Included</div>
                                                      <div class="flex items-center gap-2.5">
                                                            <div class="rounded-full w-[18px] h-[18px] bg-green-500 flex items-center justify-center text-white text-xs font-bold">✔</div>
                                                            <span class="text-gray-600 text-base">Commercial use permission</span>
                                                      </div>
                                                </div>
                                          </div>
                                          <button class="mt-5 w-full py-3 bg-green-600 text-white text-lg font-medium rounded-full flex items-center justify-center gap-2 hover:bg-green-700 transition">
                                                <span class="text-white">🛒</span> Purchase Now
                                          </button>
                                    </div>
                                    <div class="md:-ml-5 border border-black-10 rounded-[20px] p-[clamp(20px,2.5vw,30px)] flex justify-between flex-col w-[310px] h-[580px] transition-transform duration-700 ease-in-out delay-200 bg-gradient-to-r from-purple-500 to-indigo-500 opacity-100 translate-x-0" data-aos='fade-left' data-aos-duration='1200'>
                                          <div class="space-y-[clamp(8px,2.5vw,10px)] text-white">
                                                <div class="flex gap-2 items-center">
                                                      <span class="font-bold text-[clamp(30px,2.5vw,45px)]">$50</span>
                                                      <span class="line-through text-[clamp(15px,2.5vw,20px)]">$60</span>
                                                </div>
                                                <div class="space-y-[clamp(15px,2.5vw,20px)]">
                                                      <div class="space-y-2.5">
                                                            <h1 class="font-semibold text-[clamp(20px,2.5vw,27px)]">Personal</h1>
                                                            <p class="text-[clamp(12px,2.5vw,15px)]">For most businesses that want to optimize web queries</p>
                                                      </div>

                                                      <div class="space-y-2.5">
                                                            <div class="flex items-center gap-2.5">
                                                                  <div class="rounded-full w-[18px] h-[18px] bg-white flex items-center justify-center">
                                                                        ✅
                                                                  </div>
                                                                  <span class="text-base">Customer Panel</span>
                                                            </div>
                                                            <div class="flex items-center gap-2.5">
                                                                  <div class="rounded-full w-[18px] h-[18px] bg-white flex items-center justify-center">
                                                                        ✅
                                                                  </div>
                                                                  <span class="text-base">Admin Panel</span>
                                                            </div>
                                                            <div class="flex items-center gap-2.5">
                                                                  <div class="rounded-full w-[18px] h-[18px] bg-white flex items-center justify-center">
                                                                        ✅
                                                                  </div>
                                                                  <span class="text-base">Mega Menu</span>
                                                            </div>
                                                            <div class="flex items-center gap-2.5">
                                                                  <div class="rounded-full w-[18px] h-[18px] bg-white flex items-center justify-center">
                                                                        ✅
                                                                  </div>
                                                                  <span class="text-base">Quick View</span>
                                                            </div>
                                                            <div class="flex items-center gap-2.5">
                                                                  <div class="rounded-full w-[18px] h-[18px] bg-white flex items-center justify-center">
                                                                        ✅
                                                                  </div>
                                                                  <span class="text-base">Quick Order</span>
                                                            </div>
                                                            <div class="flex items-center gap-2.5">
                                                                  <div class="rounded-full w-[18px] h-[18px] bg-white flex items-center justify-center">
                                                                        ✅
                                                                  </div>
                                                                  <span class="text-base">Live Message</span>
                                                            </div>
                                                      </div>
                                                </div>
                                          </div>

                                          <button class="font-medium mt-5 text-black justify-center px-5 py-2 bg-white rounded-full flex items-center gap-2 group transition duration-300 hover:bg-indigo-600">
                                                🛍️
                                                <span class="text-primary text-[clamp(12px,2.5vw,16px)] group-hover:text-white">Purchase Now</span>
                                          </button>
                                    </div>

                              </div>
                        </div>
                  </div>
            </section>
      )
}

export default Pricing