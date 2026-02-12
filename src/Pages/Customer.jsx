import React from 'react'
import Image01 from '../../src/assets/img/imag02.jpg'
import Image03 from '../../src/assets/img/imag03.jpg'
import Image04 from '../../src/assets/img/imag04.jpg'
const Customer = () => {
      return (
            <section className='w-full pt-14'>
                  <div className='container'>
                        <div class="py-5">
                              <div class="container flex flex-col items-center justify-center w-full p-6 mx-auto text-center xl:px-0">
                                    <div class="text-sm font-bold tracking-wider text-indigo-600 uppercase" data-aos='zoom-in' data-aos-duration='1200'>Testimonials</div>
                                    <h2 class="max-w-2xl mt-3 text-3xl font-bold leading-snug tracking-tight text-gray-800 lg:leading-tight lg:text-4xl dark:text-white">Here's what our customers said</h2>
                                    <p class="max-w-2xl py-4 text-lg leading-normal text-gray-500 lg:text-xl xl:text-xl dark:text-gray-300" data-aos='zoom-in' data-aos-duration='1200'>Testimonials is a great way to increase brand trust and awareness. Use this section to highlight your popular customers.</p>
                              </div>
                              <div class="container p-6 mx-auto mb-10 xl:px-0">
                                    <div class="grid gap-10 lg:grid-cols-2 xl:grid-cols-3">
                                          <div class="lg:col-span-2 xl:col-auto" data-aos='fade-right' data-aos-duration='1200'>
                                                <div class="flex flex-col justify-between w-full h-full px-6 py-6 bg-gray-100 dark:bg-gray-800 md:px-14 rounded-2xl md:py-14 dark:bg-trueGray-800">
                                                      <p class="text-2xl leading-normal dark:text-gray-300">Share a <mark class="mx-1 text-indigo-800 bg-indigo-100 rounded-md ring-indigo-100 ring-4 dark:ring-indigo-900 dark:bg-indigo-900 dark:text-indigo-200">testimonial</mark> that hits some of your benefits from one of your popular customers.</p>
                                                      <div class="flex items-center mt-8 space-x-3">
                                                            <div class="flex-shrink-0 overflow-hidden rounded-full w-14 h-14">
                                                                  <img alt="Avatar" src={Image01} loading="lazy"/>
                                                            </div>
                                                            <div>
                                                                  <div class="text-lg font-medium text-gray-200">Sarah Steiner</div>
                                                                  <div class="text-gray-600 dark:text-gray-400">VP Sales at Google</div>
                                                            </div>
                                                      </div>
                                                </div>
                                          </div>
                                          <div class=""data-aos='fade-up' data-aos-duration='1200'>
                                                <div class="flex flex-col justify-between w-full h-full px-6 py-6 bg-gray-100 dark:bg-gray-800 md:px-14 rounded-2xl md:py-14 dark:bg-trueGray-800">
                                                      <p class="text-2xl leading-normal dark:text-gray-300">Make sure you only pick the <mark class="mx-1 text-indigo-800 bg-indigo-100 rounded-md ring-indigo-100 ring-4 dark:ring-indigo-900 dark:bg-indigo-900 dark:text-indigo-200">right sentence</mark> to keep it short and simple.</p>
                                                      <div class="flex items-center mt-8 space-x-3">
                                                            <div class="flex-shrink-0 overflow-hidden rounded-full w-14 h-14">
                                                                  <img alt="Avatar" src={Image03} loading="lazy" />
                                                            </div>
                                                            <div>
                                                                  <div class="text-lg font-medium text-gray-200">Dylan Ambrose</div>
                                                                  <div class="text-gray-600 dark:text-gray-400">Lead marketer at Netflix </div>
                                                            </div>
                                                      </div>
                                                </div>
                                          </div>
                                          <div class="" data-aos='fade-left' data-aos-duration='1200'>
                                                <div class="flex flex-col justify-between w-full h-full px-6 py-6 bg-gray-100 dark:bg-gray-800 md:px-14 rounded-2xl md:py-14 dark:bg-trueGray-800">
                                                      <p class="text-2xl leading-normal dark:text-gray-300">This is an <mark class="mx-1 text-indigo-800 bg-indigo-100 rounded-md ring-indigo-100 ring-4 dark:ring-indigo-900 dark:bg-indigo-900 dark:text-indigo-200">awesome</mark> landing page template I've seen. I would use this for anything.</p>
                                                      <div class="flex items-center mt-8 space-x-3">
                                                            <div class="flex-shrink-0 overflow-hidden rounded-full w-14 h-14">
                                                                  <img alt="Avatar" src={Image04} loading="lazy" />
                                                            </div>
                                                            <div>
                                                                  <div class="text-lg font-medium text-gray-200">Gabrielle Winn</div>
                                                                  <div class="text-gray-600 dark:text-gray-400">Co-founder of Acme Inc</div>
                                                            </div>
                                                      </div>
                                                </div>
                                          </div>
                                    </div>
                              </div>
                        </div>

                  </div>
            </section>
      )
}

export default Customer