// Asset: reusable_gel_ice_pack | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial clinical-grade reusable cryo-gel ice pack on showcase cradle plinth
// Archetype: web3d_showcase | RigClass: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'reusable_gel_ice_pack',
    name: 'Reusable Gel Ice Pack',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'medical_recovery', 'commercial_product'],
    sceneTags: ['medical', 'recovery', 'ice_pack', 'gel_pack', 'ecommerce', 'product', 'clinical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arctic_blue', options: ['arctic_blue', 'mint_relief', 'ruby_thermal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        packThickness: { type: 'number', group: 'proportion', default: 0.16, min: 0.12, max: 0.22, step: 0.02 },
        cellStyle: { type: 'select', group: 'structure', default: 'beaded_grid', options: ['smooth_pouch', 'ribbed_channels', 'beaded_grid'] },
        hasCompressionWrap: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Arctic Cryo-Bead Pack',
            values: { colorway: 'arctic_blue', accentColor: '', packThickness: 0.16, cellStyle: 'beaded_grid', hasCompressionWrap: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Slim Mint Relief Pouch',
            values: { colorway: 'mint_relief', accentColor: '', packThickness: 0.12, cellStyle: 'smooth_pouch', hasCompressionWrap: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Jumbo Ribbed Therapy Pack',
            values: { colorway: 'arctic_blue', accentColor: '', packThickness: 0.22, cellStyle: 'ribbed_channels', hasCompressionWrap: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Smart Frost-Ready Night',
            values: { colorway: 'arctic_blue', accentColor: '#00E5FF', packThickness: 0.18, cellStyle: 'beaded_grid', hasCompressionWrap: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Ruby Hot-Cold Channel Pack',
            values: { colorway: 'ruby_thermal', accentColor: '#FF9E2C', packThickness: 0.20, cellStyle: 'ribbed_channels', hasCompressionWrap: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: [
        'cold_therapy_knee_wrap',
        'first_aid_kit_case',
        'digital_infrared_thermometer',
        'insulated_gel_cooler_bag'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arctic_blue', 'mint_relief', 'ruby_thermal'], 'arctic_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const packThickness = clamp(options.packThickness, 0.12, 0.22, 0.16);
    const cellStyle = pick(options.cellStyle, ['smooth_pouch', 'ribbed_channels', 'beaded_grid'], 'beaded_grid');
    const hasCompressionWrap = options.hasCompressionWrap !== undefined ? Boolean(options.hasCompressionWrap) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, packThickness, cellStyle, hasCompressionWrap, nightMode, scale: S });

    const PALETTES = {
        arctic_blue: {
            gel: '#2998E8',
            bead: '#5CC8FF',
            flange: '#DCEAF4',
            tpu: '#CFEFFF',
            wrap: '#2C3B4E',
            plush: '#EEF5FB',
            metal: '#B8C4D0',
            plinth: '#262D37',
            glow: '#00E5FF',
            modeLabel: 'CRYO-GEL PRO'
        },
        mint_relief: {
            gel: '#2DB58A',
            bead: '#6CE5BD',
            flange: '#E1F2EC',
            tpu: '#D4FAF0',
            wrap: '#2D443E',
            plush: '#F0FAF6',
            metal: '#B8C4D0',
            plinth: '#263034',
            glow: '#38F2B8',
            modeLabel: 'MINT RELIEF'
        },
        ruby_thermal: {
            gel: '#D6455D',
            bead: '#FF7D91',
            flange: '#F5E4E7',
            tpu: '#FFE0E6',
            wrap: '#3D2B33',
            plush: '#FAF0F2',
            metal: '#D4A24C',
            plinth: '#2D2429',
            glow: '#FF9E2C',
            modeLabel: 'DUAL THERMAL'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.arctic_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.78 * S,
        plinthH: 0.14 * S,
        plinthD: 0.48 * S,
        packW: 0.62 * S,
        packH: 0.84 * S,
        packD: packThickness * S,
        flangeW: 0.72 * S,
        flangeH: 0.96 * S,
        flangeD: 0.028 * S,
        headerH: 0.11 * S,
        packCenterY: (0.14 + 0.09 + 0.48) * S,
        rGrommet: 0.032 * S,
        rBead: 0.036 * S,
        rCap: 0.028 * S,
        rLed: 0.022 * S
    });

    const matGel = makeMat('mat_icepack_gel', 'primary_surface', {
        color: pal.gel, roughness: 0.24, metalness: 0.06, hdrClearcoat: 0.85, clearcoatRoughness: 0.14
    });
    const matBead = makeMat('mat_icepack_bead', 'primary_surface', {
        color: pal.bead, roughness: 0.18, metalness: 0.08, hdrClearcoat: 0.92, clearcoatRoughness: 0.10
    });
    const matTpu = makeMat('mat_icepack_tpu', 'glass_clear', {
        color: pal.tpu, roughness: 0.12, metalness: 0.04,
        transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide, renderOrder: 6
    });
    const matFlange = makeMat('mat_icepack_flange', 'secondary_trim', {
        color: pal.flange, roughness: 0.44, metalness: 0.04
    });
    const matWrap = makeMat('mat_icepack_wrap', 'cloth_accent', {
        color: pal.wrap, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matVelcro = makeMat('mat_icepack_velcro', 'cloth_accent', {
        color: '#1E242C', roughness: 0.90, metalness: 0.02, microKind: 'woven_basket'
    });
    const matPlush = makeMat('mat_icepack_plush', 'cloth_accent', {
        color: pal.plush, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_icepack_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_icepack_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matEmissive = makeMat('mat_icepack_led', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arctic_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_icepack_gel) matByName.mat_icepack_gel.color.set(p.gel);
        if (matByName.mat_icepack_bead) matByName.mat_icepack_bead.color.set(p.bead);
        if (matByName.mat_icepack_tpu) matByName.mat_icepack_tpu.color.set(p.tpu);
        if (matByName.mat_icepack_flange) matByName.mat_icepack_flange.color.set(p.flange);
        if (matByName.mat_icepack_wrap) matByName.mat_icepack_wrap.color.set(p.wrap);
        if (matByName.mat_icepack_plush) matByName.mat_icepack_plush.color.set(p.plush);
        if (matByName.mat_icepack_metal) matByName.mat_icepack_metal.color.set(p.metal);
        if (matByName.mat_icepack_plinth) matByName.mat_icepack_plinth.color.set(p.plinth);
        if (matByName.mat_icepack_led) {
            matByName.mat_icepack_led.color.set(g);
            setDayEmissive(matByName.mat_icepack_led, g, 0.35);
            setNightEmissive(matByName.mat_icepack_led, g, 1.55);
        }
    });

    // ---- 1. Showcase Plinth & Display Cradle ----
    const plinth = markNamedPart(makeMesh(
        'icepack_display_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthCap = makeMesh(
        'icepack_plinth_collar',
        makeRoundedBox(L.plinthW * 0.90, 0.022 * S, L.plinthD * 0.86, 0.012 * S, 2, roleProfile.smoothness),
        matMetal
    );
    plinthCap.position.set(0, L.plinthH + 0.005 * S, 0);
    animGroup.add(plinthCap);

    const footGeo = makeRoundedBox(0.10 * S, 0.026 * S, 0.10 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`icepack_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * L.plinthW * 0.39, 0.013 * S, sz * L.plinthD * 0.36);
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh(
        'icepack_spec_plaque_bezel',
        makeRoundedBox(0.38 * S, 0.088 * S, 0.038 * S, 0.012 * S, 2, 2.55),
        matMetal
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaqueDecal = makeCanvasDecal('mat_icepack_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121822';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText(`${pal.modeLabel} · REUSABLE`, w * 0.5, h * 0.48, w - 48);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('-18°C FREEZE  |  +60°C WARM', w * 0.5, h * 0.78, w - 48);
    }, {
        width: 512, height: 140, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('icepack_spec_plaque_face', plaqueHousing, matPlaqueDecal, [0.33 * S, 0.062 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const cradleBaseY = L.plinthH + 0.012 * S;
    const cradleChannel = makeMesh(
        'icepack_cradle_saddle',
        makeRoundedBox(L.flangeW * 0.72, 0.085 * S, L.packD + 0.08 * S, 0.018 * S, 2, 2.5),
        matPlinth
    );
    cradleChannel.position.set(0, cradleBaseY + 0.036 * S, 0);
    animGroup.add(cradleChannel);

    for (const sx of [-1, 1]) {
        const arm = makeMesh(
            `icepack_cradle_arm_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.052 * S, 0.24 * S, L.packD + 0.065 * S, 0.014 * S, 2, 2.5),
            matMetal
        );
        arm.position.set(sx * (L.flangeW * 0.36), cradleBaseY + 0.11 * S, 0);
        animGroup.add(arm);

        const pad = makeMesh(
            `icepack_cradle_pad_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.022 * S, 0.18 * S, L.packD + 0.03 * S, 0.008 * S, 2, 2.4),
            matPlinth
        );
        pad.position.set(sx * (L.flangeW * 0.36 - 0.024 * S), cradleBaseY + 0.12 * S, 0);
        animGroup.add(pad);
    }

    // ---- 2. Heat-Sealed Perimeter Flange & Header Tab ----
    const flange = markNamedPart(makeMesh(
        'icepack_seal_flange',
        makeRoundedBox(L.flangeW, L.flangeH, L.flangeD, 0.055 * S, 3, 2.55),
        matFlange
    ));
    flange.position.set(0, L.packCenterY, 0);
    animGroup.add(flange);

    const headerTab = markNamedPart(makeMesh(
        'icepack_header_tab',
        makeRoundedBox(L.flangeW * 0.56, L.headerH, L.flangeD * 1.15, 0.024 * S, 2, 2.5),
        matFlange
    ));
    headerTab.position.set(0, L.packCenterY + L.flangeH * 0.5 + L.headerH * 0.32, 0);
    animGroup.add(headerTab);

    const grommetGeo = new THREE.TorusGeometry(L.rGrommet, 0.011 * S, 10, 20);
    const grommet = markNamedPart(makeMesh('icepack_hang_grommet', grommetGeo, matMetal));
    grommet.position.set(0, L.packCenterY + L.flangeH * 0.5 + L.headerH * 0.38, 0);
    animGroup.add(grommet);
    grommetGeo.dispose();

    const grommetPlug = makeMesh(
        'icepack_hang_hole_recess',
        new THREE.CylinderGeometry(L.rGrommet * 0.72, L.rGrommet * 0.72, L.flangeD * 1.30, 14),
        matPlinth
    );
    grommetPlug.rotation.x = Math.PI * 0.5;
    grommetPlug.position.copy(grommet.position);
    animGroup.add(grommetPlug);

    // Heat-seal crimp ribs along top & bottom flange borders
    const crimpGeo = makeRoundedBox(0.016 * S, 0.036 * S, L.flangeD + 0.010 * S, 0.005 * S, 2, 2.3);
    for (let i = 0; i < 4; i++) {
        const cx = (-0.21 + i * 0.14) * S;
        const ribTop = makeMesh(`icepack_crimp_top_${i + 1}`, crimpGeo, matMetal);
        ribTop.position.set(cx, L.packCenterY + L.flangeH * 0.5 - 0.028 * S, 0);
        const ribBot = makeMesh(`icepack_crimp_bot_${i + 1}`, crimpGeo, matMetal);
        ribBot.position.set(cx, L.packCenterY - L.flangeH * 0.5 + 0.028 * S, 0);
        animGroup.add(ribTop, ribBot);
    }
    crimpGeo.dispose();

    // Top-left ultrasonic fill seal plug (top_down & macro asymmetry)
    const sealCapBase = markNamedPart(makeMesh(
        'icepack_seal_cap_base',
        makeLatheProfile([
            [0, 0], [L.rCap * 1.15, 0], [L.rCap * 1.15, 0.020 * S],
            [L.rCap * 0.85, 0.036 * S], [0, 0.036 * S]
        ], 14),
        matMetal
    ));
    sealCapBase.position.set(-L.flangeW * 0.34, L.packCenterY + L.flangeH * 0.5 - 0.010 * S, 0);
    animGroup.add(sealCapBase);

    const sealCapPlug = makeMesh(
        'icepack_seal_cap_plug',
        makeLatheProfile([
            [0, 0], [L.rCap * 0.72, 0], [L.rCap * 0.65, 0.024 * S], [0, 0.026 * S]
        ], 12),
        matGel
    );
    sealCapPlug.position.set(-L.flangeW * 0.34, L.packCenterY + L.flangeH * 0.5 + 0.020 * S, 0);
    animGroup.add(sealCapPlug);

    // ---- 3. Plump Gel Core & Outer Translucent TPU Shell ----
    const gelCore = markNamedPart(makeMesh(
        'icepack_gel_core',
        makeRoundedBox(L.packW * 0.92, L.packH * 0.92, L.packD * 0.78, 0.048 * S, 3, 2.6),
        matGel
    ));
    gelCore.position.set(0, L.packCenterY, 0);
    animGroup.add(gelCore);

    const tpuShell = markNamedPart(makeMesh(
        'icepack_vinyl_shell',
        makeRoundedBox(L.packW, L.packH, L.packD, 0.056 * S, 3, 2.65),
        matTpu,
        false
    ));
    tpuShell.position.set(0, L.packCenterY, 0);
    animGroup.add(tpuShell);

    // ---- 4. Structure Knob: Interior Gel Cell Topology ----
    if (cellStyle === 'beaded_grid') {
        const beadGeo = new THREE.SphereGeometry(L.rBead, 10, 8);
        const cols = 4;
        const rows = 4;
        const spanX = L.packW * 0.66;
        const spanY = L.packH * 0.68;
        const beadZ = L.packD * 0.24;
        for (let r = 0; r < rows; r++) {
            const by = L.packCenterY - spanY * 0.5 + (r / (rows - 1)) * spanY;
            for (let c = 0; c < cols; c++) {
                const bx = -spanX * 0.5 + (c / (cols - 1)) * spanX;
                const bead = makeMesh(`icepack_gel_bead_${r + 1}_${c + 1}`, beadGeo, matBead);
                bead.scale.set(1.0, 1.0, 0.72);
                bead.position.set(bx, by, beadZ);
                animGroup.add(bead);
            }
        }
        beadGeo.dispose();
    } else if (cellStyle === 'ribbed_channels') {
        const baffleGeo = makeRoundedBox(0.022 * S, L.packH * 0.86, L.packD * 1.04, 0.008 * S, 2, 2.4);
        for (let i = 0; i < 3; i++) {
            const bx = (-0.155 + i * 0.155) * S;
            const baffle = makeMesh(`icepack_baffle_seam_${i + 1}`, baffleGeo, matFlange);
            baffle.position.set(bx, L.packCenterY, 0);
            animGroup.add(baffle);
        }
        baffleGeo.dispose();

        const pillowGeo = makeRoundedBox(0.115 * S, L.packH * 0.84, L.packD * 0.90, 0.032 * S, 2, 2.6);
        for (let i = 0; i < 4; i++) {
            const px = (-0.232 + i * 0.155) * S;
            const pillow = makeMesh(`icepack_gel_pillow_${i + 1}`, pillowGeo, matBead);
            pillow.position.set(px, L.packCenterY, 0.004 * S);
            animGroup.add(pillow);
        }
        pillowGeo.dispose();
    } else {
        const dimpleGeo = makeRoundedBox(0.11 * S, 0.22 * S, L.packD * 0.88, 0.034 * S, 2, 2.55);
        for (const sx of [-1, 1]) {
            const dimple = makeMesh(`icepack_flex_channel_${sx > 0 ? 'l' : 'r'}`, dimpleGeo, matBead);
            dimple.position.set(sx * L.packW * 0.24, L.packCenterY + 0.04 * S, 0.006 * S);
            animGroup.add(dimple);
        }
        dimpleGeo.dispose();

        const spineRib = makeMesh(
            'icepack_center_flex_rib',
            makeRoundedBox(0.034 * S, L.packH * 0.72, L.packD * 0.94, 0.012 * S, 2, 2.4),
            matFlange
        );
        spineRib.position.set(0, L.packCenterY, 0);
        animGroup.add(spineRib);
    }

    // ---- 5. Front Brand Badge & Smart Thermochromic Core Sensor ----
    const frontFaceZ = L.packD * 0.5;
    const brandBadgeFrame = markNamedPart(makeMesh(
        'icepack_front_badge_frame',
        makeRoundedBox(0.36 * S, 0.17 * S, 0.022 * S, 0.012 * S, 2, 2.5),
        matFlange
    ));
    brandBadgeFrame.position.set(0, L.packCenterY + L.packH * 0.22, frontFaceZ + 0.006 * S);
    animGroup.add(brandBadgeFrame);

    const matFrontDecal = makeCanvasDecal('mat_icepack_front_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.gel;
        ctx2d.fillRect(14, 14, w - 28, h * 0.52);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText(pal.modeLabel, w * 0.5, h * 0.45, w - 56);
        ctx2d.fillStyle = '#1B2430';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('FLEX-GEL · SOFT TOUCH', w * 0.5, h * 0.84, w - 48);
    }, {
        width: 512, height: 240, transparent: false, roughness: 0.32
    });
    mountSurfaceDecal('icepack_front_brand_face', brandBadgeFrame, matFrontDecal, [0.32 * S, 0.135 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Asymmetric upper-right smart temperature strip + core_pivot frost-ready jewel
    const tempBezel = markNamedPart(makeMesh(
        'icepack_temp_bezel',
        makeRoundedBox(0.11 * S, 0.16 * S, 0.026 * S, 0.014 * S, 2, 2.5),
        matPlinth
    ));
    tempBezel.position.set(L.packW * 0.32, L.packCenterY + L.packH * 0.34, frontFaceZ + 0.008 * S);
    animGroup.add(tempBezel);

    const corePivot = markNamedPart(mountPivotAtLocal(
        'core_pivot',
        animGroup,
        [L.packW * 0.32, L.packCenterY + L.packH * 0.34, frontFaceZ + 0.026 * S],
        {
            role: 'energy_core', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.9 }
        }
    ));
    const ledGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rLed, 0)));
    const ledMesh = makeMesh('icepack_temp_led', ledGeo, matEmissive, false);
    corePivot.add(ledMesh);

    // ---- 6. Rear Plush Fleece Backing & Care Instructions (back_34 polish) ----
    const rearFaceZ = -L.packD * 0.5;
    const plushBacking = markNamedPart(makeMesh(
        'icepack_plush_backing',
        makeRoundedBox(L.packW * 0.88, L.packH * 0.86, 0.024 * S, 0.036 * S, 2, 2.5),
        matPlush
    ));
    plushBacking.position.set(0, L.packCenterY, rearFaceZ - 0.004 * S);
    animGroup.add(plushBacking);

    const rearCareRecess = makeMesh(
        'icepack_rear_care_recess',
        makeRecessedPanel(L.packW * 0.64, L.packH * 0.34, 0.024 * S, 0.024 * S, 0.014 * S, 0.006 * S),
        matFlange
    );
    rearCareRecess.rotation.y = Math.PI;
    rearCareRecess.position.set(0, L.packCenterY + L.packH * 0.14, rearFaceZ - 0.016 * S);
    animGroup.add(rearCareRecess);

    const matRearDecal = makeCanvasDecal('mat_icepack_rear_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F7FAFD';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#3A4A5E';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#1B2838';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CARE & SAFETY GUIDE', w * 0.5, h * 0.30, w - 56);
        ctx2d.fillStyle = '#2B5E8E';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('FREEZE 2 HRS · WRAP BEFORE USE', w * 0.5, h * 0.58, w - 56);
        ctx2d.fillStyle = '#526070';
        ctx2d.font = '24px sans-serif';
        ctx2d.fillText('NON-TOXIC CMC GEL · WASHABLE', w * 0.5, h * 0.82, w - 56);
    }, { width: 512, height: 256, transparent: false, roughness: 0.55 });
    mountSurfaceDecal('icepack_rear_care_face', plushBacking, matRearDecal, [L.packW * 0.56, L.packH * 0.26], {
        face: '-z', offsetUV: [0, L.packH * 0.14], surfaceOffset: 0.016 * S, parent: animGroup
    });

    // ---- 7. Structure Knob: Detachable Elastic Compression Wrap ----
    if (hasCompressionWrap) {
        const wrapY = L.packCenterY - L.packH * 0.16;
        const wrapBand = markNamedPart(makeMesh(
            'icepack_wrap_band',
            makeRoundedBox(L.flangeW + 0.036 * S, 0.17 * S, L.packD + 0.048 * S, 0.022 * S, 2, 2.5),
            matWrap
        ));
        wrapBand.position.set(0, wrapY, 0);
        animGroup.add(wrapBand);

        const velcroTab = markNamedPart(makeMesh(
            'icepack_velcro_tab',
            makeRoundedBox(0.24 * S, 0.13 * S, 0.024 * S, 0.010 * S, 2, 2.4),
            matVelcro
        ));
        velcroTab.position.set(0.06 * S, wrapY, (L.packD + 0.048 * S) * 0.5 + 0.008 * S);
        animGroup.add(velcroTab);

        const wrapBuckle = markNamedPart(makeMesh(
            'icepack_wrap_buckle',
            makeRoundedBox(0.056 * S, 0.19 * S, 0.042 * S, 0.010 * S, 2, 2.45),
            matMetal
        ));
        wrapBuckle.position.set(-0.14 * S, wrapY, (L.packD + 0.048 * S) * 0.5 + 0.006 * S);
        animGroup.add(wrapBuckle);

        const keeperGeo = makeRoundedBox(0.032 * S, 0.195 * S, L.packD + 0.064 * S, 0.008 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            const keeper = makeMesh(`icepack_wrap_keeper_${sx > 0 ? 'l' : 'r'}`, keeperGeo, matMetal);
            keeper.position.set(sx * (L.flangeW * 0.5 + 0.014 * S), wrapY, 0);
            animGroup.add(keeper);
        }
        keeperGeo.dispose();
    }

    // ---- 8. Sockets & Colliders ----
    addSocket('label_anchor', animGroup, [0, L.packCenterY + L.flangeH * 0.5 + L.headerH + 0.12 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addAutoCollider(animGroup, { name: 'col_icepack_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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