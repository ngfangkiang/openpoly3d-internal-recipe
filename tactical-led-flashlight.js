// Asset: tactical_led_flashlight | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Blueprint: CNC-machined tactical LED flashlight with octagonal anti-roll heatsink, crenellated focus bezel,
// parabolic quad-LED optical core, side switch + battery bar, optional display plinth & pocket clip/lanyard.

export const meta = {
    id: 'tactical_led_flashlight',
    name: 'Tactical LED Flashlight',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'product_display', 'light_source'],
    sceneTags: ['flashlight', 'led', 'tactical', 'torch', 'product', 'ecommerce', 'electronics', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'anodized_slate', options: ['anodized_slate', 'rescue_amber', 'arctic_titanium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasBeltClipAndLanyard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Anodized Slate Pro',
            values: { colorway: 'anodized_slate', accentColor: '', barrelLength: 1.0, hasPedestal: true, hasBeltClipAndLanyard: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Pocket Torch',
            values: { colorway: 'arctic_titanium', accentColor: '', barrelLength: 0.80, hasPedestal: false, hasBeltClipAndLanyard: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Rescue Searchlight',
            values: { colorway: 'rescue_amber', accentColor: '', barrelLength: 1.25, hasPedestal: true, hasBeltClipAndLanyard: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night High-Beam Active',
            values: { colorway: 'anodized_slate', accentColor: '#00E5FF', barrelLength: 1.05, hasPedestal: true, hasBeltClipAndLanyard: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Field Carry Rescue',
            values: { colorway: 'rescue_amber', accentColor: '#FF9E2C', barrelLength: 0.90, hasPedestal: false, hasBeltClipAndLanyard: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['rugged_power_bank', 'tactical_smartwatch_display', 'portable_camping_lantern', 'laser_rangefinder_pro'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh,
        mountPivotAtLocal, mountOnBounds, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['anodized_slate', 'rescue_amber', 'arctic_titanium'], 'anodized_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.80, 1.25, 1.0);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasBeltClipAndLanyard = options.hasBeltClipAndLanyard !== undefined ? Boolean(options.hasBeltClipAndLanyard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, hasPedestal, hasBeltClipAndLanyard, nightMode, scale: S });

    const PALETTES = {
        anodized_slate: { body: '#363E4A', metal: '#B8C4D0', accent: '#2F6FD6', rubber: '#22262E', plinth: '#252A34', led: '#E8F7FF', status: '#00E5FF' },
        rescue_amber: { body: '#D97B29', metal: '#3A414A', accent: '#D4A24C', rubber: '#26282E', plinth: '#2A2522', led: '#FFF4DC', status: '#FF9E2C' },
        arctic_titanium: { body: '#C4CDD6', metal: '#525964', accent: '#3B8C5A', rubber: '#2B3038', plinth: '#222830', led: '#EBF8FF', status: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.anodized_slate;
    const statusHex = resolveHex(accentColor, pal.status);
    const ledHex = resolveHex(accentColor, pal.led);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const gripSpan = 0.52 * barrelLength * S;
    const neckSpan = 0.22 * S;
    const headSpan = 0.24 * S;
    const tailSpan = 0.14 * S;
    const totalLen = tailSpan + gripSpan + neckSpan + headSpan;
    const zTailBack = -totalLen * 0.5;
    const zGripStart = zTailBack + tailSpan;
    const zNeckStart = zGripStart + gripSpan;
    const zHeadStart = zNeckStart + neckSpan;
    const zHeadFront = zHeadStart + headSpan;
    const plinthH = 0.13 * S;
    const rHead = 0.205 * S;

    const L = strictLayout({
        S,
        barrelLength,
        hasPedestal,
        hasBeltClipAndLanyard,
        totalLen,
        tailSpan,
        gripSpan,
        neckSpan,
        headSpan,
        zTailBack,
        zGripStart,
        zNeckStart,
        zHeadStart,
        zHeadFront,
        zReflectorBack: zHeadStart + 0.05 * S,
        zLensFront: zHeadFront - 0.032 * S,
        rBarrel: 0.122 * S,
        rGrip: 0.130 * S,
        rTail: 0.136 * S,
        rNeck: 0.146 * S,
        rHead,
        rBezelOuter: 0.214 * S,
        rReflectorInner: 0.172 * S,
        plinthW: 0.68 * S,
        plinthH,
        plinthD: Math.max(0.92 * S, totalLen * 0.88),
        bodyY: hasPedestal ? (plinthH + 0.31 * S) : (rHead + 0.025 * S)
    });

    const matAnodized = makeMat('mat_fl_anodized', 'primary_surface', {
        color: pal.body, roughness: 0.36, metalness: 0.46, hdrMetalness: 0.78, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_fl_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matAccent = makeMat('mat_fl_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.86
    });
    const matReflector = makeMat('mat_fl_reflector', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_fl_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.78, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matPlinth = makeMat('mat_fl_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matCord = makeMat('mat_fl_cord', 'cloth_accent', {
        color: '#2F3640', roughness: 0.82, metalness: 0.02, microKind: 'woven_basket'
    });
    const matGlass = makeMat('mat_fl_glass', 'glass_clear', {
        color: '#B8E8FF', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matLedCore = makeMat('mat_fl_led_core', 'emissive_core', {
        color: ledHex, roughness: 0.12, metalness: 0.06,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.85 : 0.40,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.40, nightEmissive: ledHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matStatusLed = makeMat('mat_fl_status_led', 'emissive_core', {
        color: statusHex, roughness: 0.14, metalness: 0.08,
        emissive: statusHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: statusHex, dayEmissiveIntensity: 0.35, nightEmissive: statusHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.anodized_slate;
        const stHex = rHex(applied.accentColor, p.status);
        const ldHex = rHex(applied.accentColor, p.led);
        if (matByName.mat_fl_anodized) matByName.mat_fl_anodized.color.set(p.body);
        if (matByName.mat_fl_metal) matByName.mat_fl_metal.color.set(p.metal);
        if (matByName.mat_fl_accent) matByName.mat_fl_accent.color.set(p.accent);
        if (matByName.mat_fl_rubber) matByName.mat_fl_rubber.color.set(p.rubber);
        if (matByName.mat_fl_plinth) matByName.mat_fl_plinth.color.set(p.plinth);
        if (matByName.mat_fl_led_core) {
            matByName.mat_fl_led_core.color.set(ldHex);
            setDayEmissive(matByName.mat_fl_led_core, ldHex, 0.40);
            setNightEmissive(matByName.mat_fl_led_core, ldHex, 1.85);
        }
        if (matByName.mat_fl_status_led) {
            matByName.mat_fl_status_led.color.set(stHex);
            setDayEmissive(matByName.mat_fl_status_led, stHex, 0.35);
            setNightEmissive(matByName.mat_fl_status_led, stHex, 1.55);
        }
    });

    const makeOctagonPts = (radius) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i + 0.5) * (Math.PI / 4);
            pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
        }
        return pts;
    };

    const segRadial = lodSeg(24, 16);

    if (L.hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.008 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.39), 0.013 * S, sz * (L.plinthD * 0.40));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plinthTrim = makeMesh(
            'plinth_top_trim',
            makeRoundedBox(L.plinthW * 0.88, 0.018 * S, L.plinthD * 0.88, 0.012 * S, 2, 2.5),
            matMetal
        );
        plinthTrim.position.set(0, L.plinthH + 0.006 * S, 0);
        animGroup.add(plinthTrim);

        const plaqueHousing = markNamedPart(makeMesh(
            'showcase_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.088 * S, 0.038 * S, 0.010 * S, 2, 2.5),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_fl_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#12161E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = statusHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 44px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('LUMEN-X9 PRO', w * 0.5, h * 0.38, w - 56);
            ctx2d.fillStyle = statusHex;
            ctx2d.font = 'bold 26px monospace';
            ctx2d.fillText('3200 LM · IP68 · CNC AL6061', w * 0.5, h * 0.72, w - 56);
        }, {
            width: 512, height: 144, transparent: false,
            dayEmissive: statusHex, dayEmissiveIntensity: 0.24,
            nightEmissive: statusHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.064 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const cradlePositions = [
            { tag: 'rear', z: L.zGripStart + L.gripSpan * 0.22, rSeat: L.rGrip },
            { tag: 'front', z: L.zGripStart + L.gripSpan * 0.78, rSeat: L.rGrip }
        ];
        for (const c of cradlePositions) {
            const riserH = Math.max(0.08 * S, L.bodyY - c.rSeat - L.plinthH + 0.025 * S);
            const riser = markNamedPart(makeMesh(
                `cradle_riser_${c.tag}`,
                makeRoundedBox(0.11 * S, riserH, 0.056 * S, 0.012 * S, 2, 2.4),
                matMetal
            ));
            riser.position.set(0, L.plinthH + riserH * 0.5 - 0.008 * S, c.z);
            animGroup.add(riser);

            const cradleY = L.bodyY - c.rSeat * 0.62;
            const saddlePts = [
                [-c.rSeat * 1.18, 0.055 * S],
                [-c.rSeat * 0.88, 0.055 * S],
                [-c.rSeat * 0.72, -0.028 * S],
                [c.rSeat * 0.72, -0.028 * S],
                [c.rSeat * 0.88, 0.055 * S],
                [c.rSeat * 1.18, 0.055 * S],
                [c.rSeat * 0.94, -0.075 * S],
                [-c.rSeat * 0.94, -0.075 * S]
            ];
            const saddle = makeMesh(
                `cradle_saddle_${c.tag}`,
                makeBeveledExtrude(saddlePts, 0.068 * S, 0.008 * S, { axis: 'z', bevelSegments: 2, cornerRadius: 0.010 * S }),
                matRubber
            );
            saddle.position.set(0, cradleY, c.z);
            animGroup.add(saddle);
        }
    }

    const bodyHost = markNamedPart(makeGroup('flashlight_body_assembly'));
    bodyHost.position.set(0, L.bodyY, 0);
    animGroup.add(bodyHost);

    // 1. Main CNC Anodized Body + Hollow Recessed Head Bowl (watertight lathe, +Y rotated to +Z)
    const barrelProfile = [
        [0, L.zTailBack + 0.02 * S],
        [L.rTail * 0.88, L.zTailBack + 0.02 * S],
        [L.rTail, L.zTailBack + 0.036 * S],
        [L.rTail, L.zGripStart - 0.015 * S],
        [L.rBarrel, L.zGripStart],
        [L.rBarrel, L.zNeckStart],
        [L.rNeck, L.zNeckStart + 0.025 * S],
        [L.rNeck, L.zHeadStart - 0.015 * S],
        [L.rHead, L.zHeadStart + 0.028 * S],
        [L.rHead, L.zHeadFront - 0.012 * S],
        [L.rHead - 0.014 * S, L.zHeadFront],
        [L.rReflectorInner + 0.008 * S, L.zHeadFront],
        [L.rReflectorInner, L.zHeadFront - 0.025 * S],
        [L.rReflectorInner * 0.44, L.zReflectorBack],
        [0, L.zReflectorBack]
    ];
    const barrelMesh = markNamedPart(makeMesh(
        'flashlight_barrel_core',
        makeLatheProfile(barrelProfile, segRadial, null, 34),
        matAnodized
    ));
    barrelMesh.rotation.x = Math.PI * 0.5;
    bodyHost.add(barrelMesh);

    // 2. Knurled Tactical Grip Sleeve (proud of barrel by 8mm, with machined grooves)
    const g0 = L.zGripStart + 0.035 * S;
    const g1 = L.zNeckStart - 0.035 * S;
    const gMid1 = g0 + (g1 - g0) * 0.33;
    const gMid2 = g0 + (g1 - g0) * 0.67;
    const gripProfile = [
        [0, g0],
        [L.rBarrel - 0.004 * S, g0],
        [L.rGrip, g0 + 0.012 * S],
        [L.rGrip, gMid1 - 0.010 * S],
        [L.rBarrel + 0.002 * S, gMid1],
        [L.rGrip, gMid1 + 0.010 * S],
        [L.rGrip, gMid2 - 0.010 * S],
        [L.rBarrel + 0.002 * S, gMid2],
        [L.rGrip, gMid2 + 0.010 * S],
        [L.rGrip, g1 - 0.012 * S],
        [L.rBarrel - 0.004 * S, g1],
        [0, g1]
    ];
    const gripMesh = markNamedPart(makeMesh(
        'flashlight_knurled_grip',
        makeLatheProfile(gripProfile, segRadial, null, 28),
        matRubber
    ));
    gripMesh.rotation.x = Math.PI * 0.5;
    bodyHost.add(gripMesh);

    // 3. Machined Accent Trim Collars (tail & neck transitions)
    const collarGeoRear = makeLatheProfile([
        [0, -0.012 * S], [L.rBarrel + 0.014 * S, -0.012 * S], [L.rBarrel + 0.018 * S, 0], [L.rBarrel + 0.014 * S, 0.012 * S], [0, 0.012 * S]
    ], segRadial, null, 30);
    const rearAccentRing = makeMesh('flashlight_tail_accent_ring', collarGeoRear, matAccent);
    rearAccentRing.rotation.x = Math.PI * 0.5;
    rearAccentRing.position.set(0, 0, L.zGripStart + 0.014 * S);
    bodyHost.add(rearAccentRing);

    const collarGeoFront = makeLatheProfile([
        [0, -0.012 * S], [L.rHead + 0.006 * S, -0.012 * S], [L.rHead + 0.011 * S, 0], [L.rHead + 0.006 * S, 0.012 * S], [0, 0.012 * S]
    ], segRadial, null, 30);
    const headAccentRing = makeMesh('flashlight_head_accent_ring', collarGeoFront, matAccent);
    headAccentRing.rotation.x = Math.PI * 0.5;
    headAccentRing.position.set(0, 0, L.zHeadStart + 0.048 * S);
    bodyHost.add(headAccentRing);

    // 4. Octagonal Anti-Roll Heatsink Cooling Fins (4 stepped CNC rings along neck)
    const finPts = makeOctagonPts(L.rNeck + 0.036 * S);
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.022 * S, 0.005 * S, {
        axis: 'z', bevelSegments: 2, cornerRadius: 0.014 * S
    }));
    for (let i = 0; i < 4; i++) {
        const zFin = L.zNeckStart + 0.042 * S + i * 0.044 * S;
        const fin = makeMesh(`flashlight_cooling_fin_${i + 1}`, finGeo, matAnodized);
        fin.position.set(0, 0, zFin);
        bodyHost.add(fin);
    }
    finGeo.dispose();

    // 5. Rotating Focus / Strike Bezel (`ring_1_pivot`)
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', bodyHost, [0, 0, L.zHeadFront - 0.036 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 8, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const bezelOuterPts = makeOctagonPts(L.rBezelOuter);
    const bezelHolePts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        bezelHolePts.push([Math.cos(a) * (L.rReflectorInner + 0.006 * S), Math.sin(a) * (L.rReflectorInner + 0.006 * S)]);
    }
    const strikeBezel = markNamedPart(makeMesh(
        'flashlight_strike_bezel',
        bakeConvexEdgeHighlight(makeBeveledExtrude(bezelOuterPts, 0.072 * S, 0.007 * S, {
            axis: 'z', bevelSegments: 2, cornerRadius: 0.014 * S, holes: [bezelHolePts]
        })),
        matMetal
    ));
    ringPivot.add(strikeBezel);

    const toothGeo = makeRoundedBox(0.056 * S, 0.024 * S, 0.028 * S, 0.005 * S, 2, 2.3);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const rTooth = L.rReflectorInner + 0.019 * S;
        const tooth = makeMesh(`flashlight_bezel_tooth_${i + 1}`, toothGeo, matMetal);
        tooth.position.set(Math.cos(a) * rTooth, Math.sin(a) * rTooth, 0.044 * S);
        tooth.rotation.z = a + Math.PI * 0.5;
        ringPivot.add(tooth);
    }
    toothGeo.dispose();

    // 6. Parabolic Reflector Bowl, Quad-Die LED Core (`core_pivot`) & Convex Optical Lens
    const reflectorProfile = [
        [0, L.zReflectorBack + 0.006 * S],
        [L.rReflectorInner * 0.40, L.zReflectorBack + 0.006 * S],
        [L.rReflectorInner * 0.62, L.zReflectorBack + 0.042 * S],
        [L.rReflectorInner * 0.84, L.zReflectorBack + 0.095 * S],
        [L.rReflectorInner * 0.96, L.zLensFront - 0.016 * S],
        [L.rReflectorInner * 0.99, L.zLensFront - 0.016 * S],
        [L.rReflectorInner * 0.88, L.zReflectorBack + 0.088 * S],
        [L.rReflectorInner * 0.44, L.zReflectorBack + 0.002 * S],
        [0, L.zReflectorBack + 0.002 * S]
    ];
    const reflectorMesh = markNamedPart(makeMesh(
        'flashlight_parabolic_reflector',
        makeLatheProfile(reflectorProfile, segRadial, null, 45),
        matReflector
    ));
    reflectorMesh.rotation.x = Math.PI * 0.5;
    bodyHost.add(reflectorMesh);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', bodyHost, [0, 0, L.zReflectorBack + 0.014 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 0, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ledPcb = makeMesh('flashlight_led_pcb', makeRoundedBox(0.086 * S, 0.086 * S, 0.014 * S, 0.006 * S, 2, 2.4), matRubber);
    corePivot.add(ledPcb);

    const dieGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.012 * S, 0.004 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const die = makeMesh(`flashlight_led_die_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, dieGeo, matLedCore, false);
            die.position.set(sx * 0.018 * S, sy * 0.018 * S, 0.009 * S);
            corePivot.add(die);
        }
    }
    dieGeo.dispose();

    const emitterDome = makeMesh(
        'flashlight_led_phosphor_dome',
        makeLatheProfile([
            [0, 0], [0.044 * S, 0], [0.040 * S, 0.016 * S], [0.024 * S, 0.028 * S], [0, 0.032 * S]
        ], lodSeg(16, 12), null, 45),
        matLedCore,
        false
    );
    emitterDome.rotation.x = Math.PI * 0.5;
    emitterDome.position.set(0, 0, 0.008 * S);
    corePivot.add(emitterDome);

    const lensProfile = [
        [0, 0],
        [L.rReflectorInner * 0.96, 0],
        [L.rReflectorInner * 0.96, 0.010 * S],
        [L.rReflectorInner * 0.72, 0.024 * S],
        [L.rReflectorInner * 0.36, 0.034 * S],
        [0, 0.037 * S]
    ];
    const lensMesh = markNamedPart(makeMesh(
        'flashlight_optical_lens',
        makeLatheProfile(lensProfile, segRadial, null, 45),
        matGlass,
        false
    ));
    lensMesh.rotation.x = Math.PI * 0.5;
    lensMesh.position.set(0, 0, L.zLensFront - 0.012 * S);
    bodyHost.add(lensMesh);

    // 7. Top Tactical Power Switch Module, Battery Status LEDs & Side USB-C Waterproof Port
    const switchZ = L.zNeckStart + L.neckSpan * 0.50;
    const switchHousing = markNamedPart(makeMesh(
        'flashlight_switch_housing',
        makeRoundedBox(0.115 * S, 0.056 * S, 0.165 * S, 0.014 * S, 2, 2.5),
        matMetal
    ));
    switchHousing.position.set(0, L.rNeck + 0.028 * S, switchZ);
    bodyHost.add(switchHousing);

    const switchWell = makeMesh(
        'flashlight_switch_well',
        makeRecessedPanel(0.088 * S, 0.020 * S, 0.135 * S, 0.012 * S, 0.012 * S, 0.004 * S, { face: '+y' }),
        matRubber
    );
    switchWell.position.set(0, L.rNeck + 0.054 * S, switchZ);
    bodyHost.add(switchWell);

    const powerBtn = markNamedPart(makeMesh(
        'flashlight_power_button',
        makeRoundedBox(0.054 * S, 0.022 * S, 0.058 * S, 0.008 * S, 2, 2.5),
        matAccent
    ));
    powerBtn.position.set(0, L.rNeck + 0.062 * S, switchZ + 0.024 * S);
    bodyHost.add(powerBtn);

    const ledPipGeo = makeRoundedBox(0.011 * S, 0.008 * S, 0.022 * S, 0.002 * S, 2, 2.2);
    for (let i = 0; i < 4; i++) {
        const pip = makeMesh(`flashlight_battery_led_${i + 1}`, ledPipGeo, matStatusLed, false);
        pip.position.set((-1.5 + i) * 0.016 * S, L.rNeck + 0.058 * S, switchZ - 0.036 * S);
        bodyHost.add(pip);
    }
    ledPipGeo.dispose();

    const usbcCover = markNamedPart(makeMesh(
        'flashlight_usbc_port_cover',
        makeRoundedBox(0.026 * S, 0.044 * S, 0.095 * S, 0.008 * S, 2, 2.4),
        matRubber
    ));
    usbcCover.position.set(-(L.rNeck + 0.016 * S), 0, switchZ);
    bodyHost.add(usbcCover);

    // 8. Side Machined Brand Boss & 512px Engraved Spec Decal (+X flank)
    const brandBoss = markNamedPart(makeMesh(
        'flashlight_brand_boss',
        makeRoundedBox(0.028 * S, 0.072 * S, L.gripSpan * 0.56, 0.008 * S, 2, 2.4),
        matAnodized
    ));
    brandBoss.position.set(L.rGrip + 0.004 * S, 0, L.zGripStart + L.gripSpan * 0.50);
    bodyHost.add(brandBoss);

    const matBrandDecal = makeCanvasDecal('mat_fl_brand_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#9BA7B6';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('LUMEN-X9 · 3200LM', w * 0.5, h * 0.50, w - 44);
    }, { width: 512, height: 128, transparent: false, roughness: 0.34, metalness: 0.35 });
    mountSurfaceDecal('flashlight_brand_label', brandBoss, matBrandDecal, [L.gripSpan * 0.48, 0.052 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: bodyHost
    });

    // 9. Tactical Tailcap Collar, Rear Recessed Clicky Switch & Lanyard Lugs (-Z Back-3/4 Polish)
    const tailRingPts = makeOctagonPts(L.rTail + 0.010 * S);
    const tailCollar = markNamedPart(makeMesh(
        'flashlight_tailcap_collar',
        bakeConvexEdgeHighlight(makeBeveledExtrude(tailRingPts, 0.078 * S, 0.007 * S, {
            axis: 'z', bevelSegments: 2, cornerRadius: 0.014 * S
        })),
        matMetal
    ));
    tailCollar.position.set(0, 0, L.zTailBack + 0.052 * S);
    bodyHost.add(tailCollar);

    const tailRecess = makeMesh(
        'flashlight_tail_recess',
        makeRecessedPanel(L.rTail * 1.38, L.rTail * 1.38, 0.032 * S, 0.020 * S, 0.020 * S, 0.005 * S),
        matAnodized
    );
    tailRecess.rotation.y = Math.PI;
    tailRecess.position.set(0, 0, L.zTailBack + 0.012 * S);
    bodyHost.add(tailRecess);

    const tailSwitch = markNamedPart(makeMesh(
        'flashlight_tail_switch',
        makeLatheProfile([
            [0, 0], [0.064 * S, 0], [0.064 * S, 0.016 * S], [0.052 * S, 0.028 * S], [0, 0.030 * S]
        ], lodSeg(16, 12), null, 34),
        matRubber
    ));
    tailSwitch.rotation.x = -Math.PI * 0.5;
    tailSwitch.position.set(0, 0, L.zTailBack + 0.014 * S);
    bodyHost.add(tailSwitch);

    const lugGeo = makeRoundedBox(0.034 * S, 0.038 * S, 0.044 * S, 0.006 * S, 2, 2.3);
    for (const sx of [-1, 1]) {
        const lug = makeMesh(`flashlight_tail_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matMetal);
        lug.position.set(sx * (L.rTail + 0.008 * S), 0, L.zTailBack + 0.026 * S);
        bodyHost.add(lug);
    }
    lugGeo.dispose();

    // 10. Optional Spring-Steel Pocket Clip & Rear Paracord Wrist Lanyard
    if (L.hasBeltClipAndLanyard) {
        const clipPts = [
            [-(L.rGrip - 0.006 * S), 0, L.zGripStart + 0.055 * S],
            [-(L.rGrip + 0.032 * S), 0, L.zGripStart + 0.075 * S],
            [-(L.rGrip + 0.046 * S), 0, L.zGripStart + L.gripSpan * 0.45],
            [-(L.rGrip + 0.034 * S), 0, L.zGripStart + L.gripSpan * 0.80],
            [-(L.rGrip + 0.056 * S), 0, L.zGripStart + L.gripSpan * 0.90]
        ];
        const beltClip = markNamedPart(makeMesh(
            'flashlight_pocket_clip',
            makeTaperedTube(clipPts, [0.022 * S, 0.022 * S, 0.018 * S, 0.016 * S, 0.020 * S], lodSeg(18, 12), 8, {
                profile: 'strap', aspect: 0.24, widthHint: [0, 1, 0], capEnds: true
            }),
            matMetal
        ));
        bodyHost.add(beltClip);

        const screwGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.014 * S, 6);
        for (const sy of [-1, 1]) {
            const screw = makeMesh(`flashlight_clip_screw_${sy > 0 ? 't' : 'b'}`, screwGeo, matAccent);
            screw.rotation.z = Math.PI * 0.5;
            screw.position.set(-(L.rGrip + 0.010 * S), sy * 0.014 * S, L.zGripStart + 0.062 * S);
            bodyHost.add(screw);
        }
        screwGeo.dispose();

        const lanyardPts = [
            [-(L.rTail + 0.010 * S), 0, L.zTailBack + 0.022 * S],
            [-(L.rTail + 0.045 * S), -0.025 * S, L.zTailBack - 0.048 * S],
            [-0.085 * S, -0.048 * S, L.zTailBack - 0.135 * S],
            [0.010 * S, -0.055 * S, L.zTailBack - 0.165 * S],
            [0.095 * S, -0.040 * S, L.zTailBack - 0.120 * S],
            [L.rTail + 0.032 * S, -0.018 * S, L.zTailBack - 0.042 * S],
            [L.rTail + 0.010 * S, 0, L.zTailBack + 0.022 * S]
        ];
        const lanyardLoop = markNamedPart(makeMesh(
            'flashlight_paracord_lanyard',
            makeTaperedTube(lanyardPts, 0.011 * S, lodSeg(20, 14), 8, { profile: 'round', capEnds: true }),
            matCord
        ));
        bodyHost.add(lanyardLoop);

        const cinchBead = makeMesh(
            'flashlight_lanyard_bead',
            makeLatheProfile([
                [0, -0.018 * S], [0.020 * S, -0.018 * S], [0.024 * S, 0], [0.020 * S, 0.018 * S], [0, 0.018 * S]
            ], 12, null, 30),
            matAccent
        );
        cinchBead.rotation.z = Math.PI * 0.5;
        cinchBead.position.set(0.010 * S, -0.055 * S, L.zTailBack - 0.165 * S);
        bodyHost.add(cinchBead);
    }

    addSocket('label_anchor', animGroup, [0, L.bodyY + L.rHead + 0.15 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('muzzle_fx', bodyHost, [0, 0, L.zHeadFront + 0.015 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addAutoCollider(animGroup, { name: 'col_flashlight_showcase', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}