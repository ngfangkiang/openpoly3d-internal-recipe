// Asset: reusable_water_tumbler | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Insulated stainless-steel reusable water tumbler with silicone boot, handle, Tritan lid, straw & smart temp dial.

export const meta = {
    id: 'reusable_water_tumbler',
    name: 'Reusable Water Tumbler',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'drinkware_product'],
    sceneTags: ['tumbler', 'bottle', 'drinkware', 'ecommerce', 'product', 'reusable', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sage_matte', options: ['sage_matte', 'coral_blush', 'obsidian_steel', 'glacier_blue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tumblerHeight: { type: 'number', group: 'proportion', default: 0.92, min: 0.74, max: 1.12, step: 0.04 },
        hasHandle: { type: 'boolean', group: 'structure', default: true },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sage Hero Showcase', values: { colorway: 'sage_matte', accentColor: '', tumblerHeight: 0.92, hasHandle: true, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Commuter Cup', values: { colorway: 'glacier_blue', accentColor: '', tumblerHeight: 0.74, hasHandle: false, hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand 40oz Obsidian', values: { colorway: 'obsidian_steel', accentColor: '', tumblerHeight: 1.12, hasHandle: true, hasPedestal: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Smart LED Edition', values: { colorway: 'obsidian_steel', accentColor: '#00E5FF', tumblerHeight: 0.96, hasHandle: true, hasPedestal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Coral Countertop Tumbler', values: { colorway: 'coral_blush', accentColor: '#FF9E2C', tumblerHeight: 0.84, hasHandle: true, hasPedestal: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['smart_wireless_headphones', 'minimalist_espresso_maker', 'ceramic_pour_over_kettle', 'insulated_bento_lunchbox'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sage_matte', 'coral_blush', 'obsidian_steel', 'glacier_blue'], 'sage_matte');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tumblerHeight = clamp(options.tumblerHeight, 0.74, 1.12, 0.92);
    const hasHandle = options.hasHandle !== undefined ? Boolean(options.hasHandle) : true;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, tumblerHeight, hasHandle, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        sage_matte: { body: '#6D9B83', silicone: '#3C594B', steel: '#C2CDD8', plinth: '#232830', lidTint: '#CFE8F2', glow: '#3EE6A8', label: 'SAGE 40OZ' },
        coral_blush: { body: '#E57A72', silicone: '#9E4540', steel: '#D8DEE6', plinth: '#2B2326', lidTint: '#F4DFDF', glow: '#FF9E2C', label: 'CORAL 40OZ' },
        obsidian_steel: { body: '#2C323B', silicone: '#1B1F26', steel: '#B8C4D0', plinth: '#1E222A', lidTint: '#B9D6E8', glow: '#00E5FF', label: 'PRO 40OZ' },
        glacier_blue: { body: '#5B9BD5', silicone: '#2D5882', steel: '#CFD9E3', plinth: '#222A35', lidTint: '#D4ECFA', glow: '#38BDF8', label: 'ICE 32OZ' }
    };
    const pal = PALETTES[colorway] || PALETTES.sage_matte;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthH = hasPedestal ? 0.13 * S : 0;
    const baseY = hasPedestal ? plinthH - 0.008 * S : 0;
    const tumblerH = tumblerHeight * S;
    const shoulderY = baseY + tumblerH * 0.34;
    const bodyTopY = baseY + tumblerH;
    const lidH = 0.088 * S;
    const lidTopY = bodyTopY + lidH;

    const L = strictLayout({
        S,
        plinthH,
        rPlinth: 0.36 * S,
        baseY,
        tumblerH,
        bootH: tumblerH * 0.24,
        shoulderY,
        bodyTopY,
        lidH,
        lidTopY,
        rBase: 0.155 * S,
        rBody: 0.215 * S,
        rLid: 0.222 * S,
        rDial: 0.062 * S,
        rStraw: 0.017 * S
    });

    const matBody = makeMat('mat_tumbler_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.12, hdrClearcoat: 0.35, aoMode: 'warm'
    });
    const matSilicone = makeMat('mat_tumbler_silicone', 'secondary_trim', {
        color: pal.silicone, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_tumbler_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matPlinth = makeMat('mat_tumbler_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matLidGlass = makeMat('mat_tumbler_lid_glass', 'glass_clear', {
        color: pal.lidTint, roughness: 0.10, metalness: 0.08,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_tumbler_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sage_matte;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tumbler_body) matByName.mat_tumbler_body.color.set(p.body);
        if (matByName.mat_tumbler_silicone) matByName.mat_tumbler_silicone.color.set(p.silicone);
        if (matByName.mat_tumbler_steel) matByName.mat_tumbler_steel.color.set(p.steel);
        if (matByName.mat_tumbler_plinth) matByName.mat_tumbler_plinth.color.set(p.plinth);
        if (matByName.mat_tumbler_lid_glass) matByName.mat_tumbler_lid_glass.color.set(p.lidTint);
        if (matByName.mat_tumbler_glow) {
            matByName.mat_tumbler_glow.color.set(g);
            setDayEmissive(matByName.mat_tumbler_glow, g, 0.35);
            setNightEmissive(matByName.mat_tumbler_glow, g, 1.45);
        }
    });

    const segMain = lodSeg(28, 16);

    // 1. Optional Showcase Pedestal & Spec Plaque
    if (hasPedestal) {
        const plinthPairs = [
            [0, 0],
            [L.rPlinth * 0.98, 0],
            [L.rPlinth, 0.016 * S],
            [L.rPlinth, L.plinthH - 0.018 * S],
            [L.rPlinth * 0.94, L.plinthH],
            [0, L.plinthH]
        ];
        const plinth = markNamedPart(makeMesh('showcase_plinth', makeLatheProfile(plinthPairs, segMain), matPlinth));
        animGroup.add(plinth);

        const rimGeo = new THREE.TorusGeometry(L.rPlinth * 0.945, 0.010 * S, 8, segMain);
        const plinthRim = makeMesh('showcase_plinth_rim', rimGeo, matSteel);
        plinthRim.rotation.x = Math.PI * 0.5;
        plinthRim.position.set(0, L.plinthH - 0.008 * S, 0);
        animGroup.add(plinthRim);
        rimGeo.dispose();

        const coasterGeo = new THREE.TorusGeometry(L.rBase + 0.048 * S, 0.009 * S, 8, segMain);
        const coasterGlow = makeMesh('showcase_coaster_glow', coasterGeo, matGlow, false);
        coasterGlow.rotation.x = Math.PI * 0.5;
        coasterGlow.position.set(0, L.plinthH + 0.002 * S, 0);
        animGroup.add(coasterGlow);
        coasterGeo.dispose();

        const footGeo = makeRoundedBox(0.085 * S, 0.022 * S, 0.085 * S, 0.008 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matSteel);
                foot.position.set(sx * (L.rPlinth * 0.62), 0.011 * S, sz * (L.rPlinth * 0.62));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh('showcase_plaque_bezel', makeRoundedBox(0.28 * S, 0.082 * S, 0.040 * S, 0.010 * S, 2, 2.55), matSteel));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
        const matPlaque = makeCanvasDecal('mat_tumbler_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#12171F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 48px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('HYDRO PRO TUMBLER', w * 0.5, h * 0.36, w - 64);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 30px sans-serif';
            ctx2d.fillText('VACUUM INSULATED  •  18/8 STEEL', w * 0.5, h * 0.72, w - 64);
        }, { width: 512, height: 160, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.24 * S, 0.062 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.baseY + L.tumblerH * 0.52, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.7 }
        }));
        const orbitGeo = new THREE.TorusGeometry(L.rBody + 0.19 * S, 0.012 * S, 8, segMain);
        const orbitRing = makeMesh('showcase_orbit_ring', orbitGeo, matSteel);
        orbitRing.rotation.set(0.32, 0, 0.18);
        ringPivot.add(orbitRing);
        orbitGeo.dispose();
    }

    // 2. Primary Tumbler Body & Silicone Boot
    const bodyPairs = [
        [0, L.baseY],
        [L.rBase * 0.90, L.baseY],
        [L.rBase, L.baseY + 0.018 * S],
        [L.rBase + 0.004 * S, L.baseY + L.tumblerH * 0.26],
        [L.rBase + 0.018 * S, L.shoulderY - 0.035 * S],
        [L.rBody - 0.010 * S, L.shoulderY + 0.025 * S],
        [L.rBody, L.shoulderY + 0.075 * S],
        [L.rBody + 0.005 * S, L.bodyTopY - 0.055 * S],
        [L.rBody, L.bodyTopY - 0.016 * S],
        [L.rBody - 0.012 * S, L.bodyTopY],
        [0, L.bodyTopY]
    ];
    const bodyMesh = markNamedPart(makeMesh('tumbler_body_shell', makeLatheProfile(bodyPairs, segMain), matBody));
    animGroup.add(bodyMesh);

    const bootPairs = [
        [0, L.baseY - 0.002 * S],
        [L.rBase * 0.94, L.baseY - 0.002 * S],
        [L.rBase + 0.012 * S, L.baseY + 0.016 * S],
        [L.rBase + 0.013 * S, L.baseY + L.bootH - 0.014 * S],
        [L.rBase + 0.006 * S, L.baseY + L.bootH],
        [0, L.baseY + L.bootH]
    ];
    const bootMesh = markNamedPart(makeMesh('tumbler_silicone_boot', makeLatheProfile(bootPairs, segMain), matSilicone));
    animGroup.add(bootMesh);

    const ribGeo = new THREE.TorusGeometry(L.rBase + 0.013 * S, 0.008 * S, 8, segMain);
    for (let i = 0; i < 2; i++) {
        const rib = makeMesh(`tumbler_boot_rib_${i + 1}`, ribGeo, matSilicone);
        rib.rotation.x = Math.PI * 0.5;
        rib.position.set(0, L.baseY + L.bootH * (0.36 + i * 0.34), 0);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const waistRingGeo = new THREE.TorusGeometry(L.rBody - 0.008 * S, 0.009 * S, 8, segMain);
    const waistRing = makeMesh('tumbler_waist_trim_ring', waistRingGeo, matSteel);
    waistRing.rotation.x = Math.PI * 0.5;
    waistRing.position.set(0, L.shoulderY + 0.025 * S, 0);
    animGroup.add(waistRing);
    waistRingGeo.dispose();

    const steelRimPairs = [
        [0, L.bodyTopY - 0.048 * S],
        [L.rBody + 0.009 * S, L.bodyTopY - 0.048 * S],
        [L.rBody + 0.011 * S, L.bodyTopY - 0.010 * S],
        [L.rBody + 0.004 * S, L.bodyTopY + 0.006 * S],
        [0, L.bodyTopY + 0.006 * S]
    ];
    const steelRim = markNamedPart(makeMesh('tumbler_steel_rim', makeLatheProfile(steelRimPairs, segMain), matSteel));
    animGroup.add(steelRim);

    // 3. Multi-Part Lid, Straw & Smart Hydration Core Dial
    const gasketGeo = new THREE.TorusGeometry(L.rBody + 0.004 * S, 0.011 * S, 8, segMain);
    const lidGasket = makeMesh('tumbler_lid_gasket', gasketGeo, matSilicone);
    lidGasket.rotation.x = Math.PI * 0.5;
    lidGasket.position.set(0, L.bodyTopY + 0.006 * S, 0);
    animGroup.add(lidGasket);
    gasketGeo.dispose();

    const innerCapPairs = [
        [0, L.bodyTopY],
        [L.rBody - 0.018 * S, L.bodyTopY],
        [L.rBody - 0.018 * S, L.bodyTopY + L.lidH * 0.62],
        [L.rBody - 0.032 * S, L.bodyTopY + L.lidH * 0.72],
        [0, L.bodyTopY + L.lidH * 0.72]
    ];
    animGroup.add(makeMesh('tumbler_lid_inner_cap', makeLatheProfile(innerCapPairs, segMain), matSteel));

    const lidDomePairs = [
        [0, L.bodyTopY + 0.008 * S],
        [L.rLid, L.bodyTopY + 0.008 * S],
        [L.rLid + 0.006 * S, L.bodyTopY + L.lidH * 0.45],
        [L.rLid - 0.006 * S, L.lidTopY - 0.014 * S],
        [L.rLid - 0.024 * S, L.lidTopY],
        [0, L.lidTopY]
    ];
    const lidDome = markNamedPart(makeMesh('tumbler_lid_dome', makeLatheProfile(lidDomePairs, segMain), matLidGlass, false));
    animGroup.add(lidDome);

    const sliderTrack = makeMesh('tumbler_lid_slider_track', makeRoundedBox(0.056 * S, 0.020 * S, 0.13 * S, 0.007 * S, 2, 2.5), matSilicone);
    sliderTrack.position.set(-0.105 * S, L.lidTopY + 0.002 * S, 0);
    const thumbTab = markNamedPart(makeMesh('tumbler_lid_thumb_tab', makeRoundedBox(0.044 * S, 0.030 * S, 0.056 * S, 0.008 * S, 2, 2.5), matSteel));
    thumbTab.position.set(-0.105 * S, L.lidTopY + 0.014 * S, 0.022 * S);
    animGroup.add(sliderTrack, thumbTab);

    const grommetPairs = [
        [0, L.lidTopY - 0.012 * S],
        [0.038 * S, L.lidTopY - 0.012 * S],
        [0.036 * S, L.lidTopY + 0.016 * S],
        [0.026 * S, L.lidTopY + 0.022 * S],
        [0, L.lidTopY + 0.022 * S]
    ];
    const strawGrommet = makeMesh('tumbler_straw_grommet', makeLatheProfile(grommetPairs, 16), matSilicone);
    strawGrommet.position.set(0, 0, -0.068 * S);
    animGroup.add(strawGrommet);

    const strawPts = [
        [0, L.bodyTopY + 0.02 * S, -0.068 * S],
        [0, L.lidTopY + 0.10 * S, -0.068 * S],
        [0, L.lidTopY + 0.18 * S, -0.046 * S],
        [0, L.lidTopY + 0.23 * S, -0.008 * S]
    ];
    const strawTube = markNamedPart(makeMesh('tumbler_straw_tube', makeTaperedTube(strawPts, L.rStraw, 14, 12), matSteel));
    const strawTipPts = [
        [0, L.lidTopY + 0.215 * S, -0.019 * S],
        [0, L.lidTopY + 0.255 * S, 0.016 * S]
    ];
    const strawTip = makeMesh('tumbler_straw_tip', makeTaperedTube(strawTipPts, L.rStraw * 1.18, 8, 12), matSilicone);
    animGroup.add(strawTube, strawTip);

    // Smart Temp Dial & core_pivot LED Ring (Top-Down Focal Detail)
    const dialZ = 0.068 * S;
    const dialBezelPairs = [
        [0, L.lidTopY - 0.008 * S],
        [L.rDial, L.lidTopY - 0.008 * S],
        [L.rDial, L.lidTopY + 0.014 * S],
        [L.rDial * 0.90, L.lidTopY + 0.018 * S],
        [0, L.lidTopY + 0.018 * S]
    ];
    const dialBezel = markNamedPart(makeMesh('tumbler_temp_bezel', makeLatheProfile(dialBezelPairs, 20), matSteel));
    dialBezel.position.set(0, 0, dialZ);
    animGroup.add(dialBezel);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.lidTopY + 0.016 * S, dialZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreRingGeo = new THREE.TorusGeometry(L.rDial * 0.96, 0.006 * S, 8, 20);
    const coreRing = makeMesh('tumbler_temp_core_ring', coreRingGeo, matGlow, false);
    coreRing.rotation.x = Math.PI * 0.5;
    corePivot.add(coreRing);
    coreRingGeo.dispose();

    const matTempDial = makeCanvasDecal('mat_tumbler_temp_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D131C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 92px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('4°C', w * 0.5, h * 0.46, w * 0.68);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('ICE COLD', w * 0.5, h * 0.72, w * 0.66);
    }, { size: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true });
    mountSurfaceDecal('tumbler_temp_dial_decal', dialBezel, matTempDial, [L.rDial * 1.72, L.rDial * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 4. Front Branding Emblem (+Z) & Rear Measurement Scale / Carry Lug (-Z)
    const emblemY = L.shoulderY + (L.bodyTopY - L.shoulderY) * 0.56;
    const emblemPlate = markNamedPart(makeMesh('tumbler_front_emblem_plate', makeRoundedBox(0.19 * S, 0.14 * S, 0.026 * S, 0.009 * S, 2, 2.55), matSteel));
    emblemPlate.position.set(0, emblemY, L.rBody - 0.005 * S);
    animGroup.add(emblemPlate);

    const matFrontBrand = makeCanvasDecal('mat_tumbler_brand_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#18202B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 68px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HYDRO', w * 0.5, h * 0.35, w - 64);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 40px sans-serif';
        ctx2d.fillText(pal.label, w * 0.5, h * 0.68, w - 64);
    }, { width: 384, height: 256, dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true });
    mountSurfaceDecal('tumbler_front_brand_decal', emblemPlate, matFrontBrand, [0.16 * S, 0.11 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearBayY = L.shoulderY + (L.bodyTopY - L.shoulderY) * 0.48;
    const rearGripBay = markNamedPart(makeMesh('tumbler_rear_grip_bay', makeRecessedPanel(0.11 * S, 0.27 * S, 0.028 * S, 0.013 * S, 0.010 * S, 0.004 * S, { face: '-z' }), matSilicone));
    rearGripBay.position.set(0, rearBayY, -(L.rBody - 0.004 * S));
    animGroup.add(rearGripBay);

    const matRearScale = makeCanvasDecal('mat_tumbler_rear_scale', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141921';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#9AA6B4';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        const marks = ['40 OZ', '32 OZ', '24 OZ', '16 OZ', '8 OZ'];
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'right';
        ctx2d.textBaseline = 'middle';
        marks.forEach((lbl, idx) => {
            const yy = 64 + idx * 96;
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(24, yy - 4, 48, 8);
            ctx2d.fillStyle = '#E6EDF5';
            ctx2d.fillText(lbl, w - 22, yy, w - 96);
        });
    }, { width: 224, height: 512, dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.70, nightUseAccent: true });
    mountSurfaceDecal('tumbler_rear_scale_decal', rearGripBay, matRearScale, [0.078 * S, 0.23 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearLug = makeMesh('tumbler_rear_carry_lug', makeRoundedBox(0.064 * S, 0.044 * S, 0.040 * S, 0.010 * S, 2, 2.4), matSteel);
    rearLug.position.set(0, L.bodyTopY - 0.032 * S, -(L.rBody + 0.010 * S));
    const carabinerGeo = new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 18);
    const carabinerRing = makeMesh('tumbler_rear_carabiner_ring', carabinerGeo, matSteel);
    carabinerRing.position.set(0, L.bodyTopY - 0.056 * S, -(L.rBody + 0.028 * S));
    carabinerRing.rotation.x = 0.25;
    animGroup.add(rearLug, carabinerRing);
    carabinerGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    for (const [tag, dy] of [['top', 0.115 * S], ['bot', -0.115 * S]]) {
        const rv = makeMesh(`tumbler_rear_rivet_${tag}`, rivetGeo, matSteel);
        rv.position.set(0, rearBayY + dy, -(L.rBody + 0.011 * S));
        animGroup.add(rv);
    }

    // 5. Optional Ergonomic Side Handle (+X, XY-plane arch with widthHint: [0, 0, 1])
    if (hasHandle) {
        const hTopY = L.bodyTopY - L.tumblerH * 0.16;
        const hBotY = L.shoulderY + L.tumblerH * 0.09;
        const hMidY = (hTopY + hBotY) * 0.5;
        const hOutX = L.rBody + 0.165 * S;

        const mountTop = markNamedPart(makeMesh('tumbler_handle_mount_top', makeRoundedBox(0.058 * S, 0.056 * S, 0.072 * S, 0.012 * S, 2, 2.5), matSteel));
        mountTop.position.set(L.rBody + 0.006 * S, hTopY, 0);
        const mountBot = markNamedPart(makeMesh('tumbler_handle_mount_bot', makeRoundedBox(0.058 * S, 0.056 * S, 0.072 * S, 0.012 * S, 2, 2.5), matSteel));
        mountBot.position.set(L.rBody + 0.006 * S, hBotY, 0);
        animGroup.add(mountTop, mountBot);

        const handlePts = [
            [L.rBody - 0.010 * S, hTopY, 0],
            [L.rBody + 0.095 * S, hTopY + 0.012 * S, 0],
            [hOutX, hTopY - 0.045 * S, 0],
            [hOutX + 0.006 * S, hMidY, 0],
            [hOutX - 0.006 * S, hBotY + 0.042 * S, 0],
            [L.rBody + 0.088 * S, hBotY - 0.010 * S, 0],
            [L.rBody - 0.010 * S, hBotY, 0]
        ];
        const handleArch = markNamedPart(makeMesh('tumbler_handle_arch', makeTaperedTube(handlePts, 0.032 * S, 20, 10, {
            profile: 'strap', aspect: 0.52, widthHint: [0, 0, 1]
        }), matBody));
        animGroup.add(handleArch);

        const gripPadPts = [
            [hOutX - 0.012 * S, hTopY - 0.068 * S, 0],
            [hOutX - 0.008 * S, hMidY, 0],
            [hOutX - 0.016 * S, hBotY + 0.065 * S, 0]
        ];
        const handleGripPad = makeMesh('tumbler_handle_grip_pad', makeTaperedTube(gripPadPts, 0.025 * S, 10, 8, {
            profile: 'strap', aspect: 0.45, widthHint: [0, 0, 1]
        }), matSilicone);
        animGroup.add(handleGripPad);

        for (const [tag, hy] of [['top', hTopY], ['bot', hBotY]]) {
            const hRv = makeMesh(`tumbler_handle_rivet_${tag}`, rivetGeo, matSteel);
            hRv.position.set(L.rBody + 0.034 * S, hy, 0);
            animGroup.add(hRv);
        }
    }
    rivetGeo.dispose();

    addSocket('label_anchor', animGroup, [0, L.lidTopY + 0.30 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('cup_slot', animGroup, [0, L.baseY, 0], [0, 0, 0], { provides: 'prop_small' });
    addAutoCollider(animGroup, { name: 'col_tumbler_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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