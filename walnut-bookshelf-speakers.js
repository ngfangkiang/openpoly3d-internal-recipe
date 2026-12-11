// Asset: walnut_bookshelf_speakers | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Matched hi-fi stereo walnut bookshelf speakers with machined waveguides, Kevlar cones, rear ports & isolation stands.

export const meta = {
    id: 'walnut_bookshelf_speakers',
    name: 'Walnut Bookshelf Speakers',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'audio_monitor', 'hifi_pair'],
    sceneTags: ['speaker', 'audio', 'hifi', 'walnut', 'wood', 'bookshelf', 'product', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'american_walnut', options: ['american_walnut', 'smoked_oak', 'matte_ebony'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cabinetDepth: { type: 'number', group: 'proportion', default: 0.38, min: 0.32, max: 0.48, step: 0.04 },
        hasGrilles: { type: 'boolean', group: 'structure', default: false },
        hasIsolationStands: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'American Walnut Studio Pair', values: { colorway: 'american_walnut', accentColor: '', cabinetDepth: 0.38, hasGrilles: false, hasIsolationStands: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Desktop Monitors', values: { colorway: 'smoked_oak', accentColor: '', cabinetDepth: 0.32, hasGrilles: false, hasIsolationStands: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Reference Deep Cabinets', values: { colorway: 'american_walnut', accentColor: '', cabinetDepth: 0.48, hasGrilles: false, hasIsolationStands: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Listening Session', values: { colorway: 'matte_ebony', accentColor: '#FF9E2C', cabinetDepth: 0.40, hasGrilles: false, hasIsolationStands: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Smoked Oak With Grilles', values: { colorway: 'smoked_oak', accentColor: '#D4A24C', cabinetDepth: 0.36, hasGrilles: true, hasIsolationStands: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['vinyl_turntable_deck', 'tube_headphone_amp', 'studio_monitor_headphones', 'midcentury_media_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        mountPivotAtLocal, mountOnBounds, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['american_walnut', 'smoked_oak', 'matte_ebony'], 'american_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cabinetDepth = clamp(options.cabinetDepth, 0.32, 0.48, 0.38);
    const hasGrilles = Boolean(options.hasGrilles);
    const hasIsolationStands = options.hasIsolationStands !== undefined ? Boolean(options.hasIsolationStands) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, cabinetDepth, hasGrilles, hasIsolationStands, nightMode, scale: S });

    const PALETTES = {
        american_walnut: { wood: '#8B5A34', baffle: '#23262D', cloth: '#3A3531', brass: '#D4A24C', cone: '#B66E3B', stand: '#2E333B', plinth: '#252930', glow: '#FF9E2C' },
        smoked_oak: { wood: '#6E553E', baffle: '#282C33', cloth: '#544E47', brass: '#C8A464', cone: '#9E734A', stand: '#3A414A', plinth: '#2C3038', glow: '#FFB84D' },
        matte_ebony: { wood: '#34373E', baffle: '#1B1E24', cloth: '#2B2F36', brass: '#C99A49', cone: '#C27438', stand: '#252A32', plinth: '#1E2229', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.american_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const cabW = 0.42 * S;
    const cabH = 0.68 * S;
    const cabD = cabinetDepth * S;
    const pairGap = 0.18 * S;
    const pairOffsetX = (cabW + pairGap) * 0.5;
    const plinthW = cabW * 2 + pairGap + 0.18 * S;
    const plinthH = hasIsolationStands ? 0.082 * S : 0;
    const plinthD = cabD + 0.14 * S;
    const standH = hasIsolationStands ? 0.135 * S : 0.036 * S;
    const cabBaseY = plinthH + standH;
    const cabCenterY = cabBaseY + cabH * 0.5;

    const L = strictLayout({
        S, cabW, cabH, cabD, pairGap, pairOffsetX,
        plinthW, plinthH, plinthD, standH, cabBaseY, cabCenterY,
        rTweeter: 0.068 * S,
        rTweeterDome: 0.028 * S,
        rWoofer: 0.142 * S,
        rPhasePlug: 0.024 * S,
        rPort: 0.044 * S,
        rKnob: 0.022 * S,
        rFoot: 0.026 * S,
        rPost: 0.011 * S,
        rPin: 0.008 * S,
        tweeterY: cabCenterY + cabH * 0.24,
        wooferY: cabCenterY - cabH * 0.125,
        frontFaceZ: cabD * 0.5,
        rearFaceZ: -cabD * 0.5,
        hasGrilles,
        hasIsolationStands
    });

    const matWood = makeMat('mat_speaker_walnut', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.04, microKind: 'wood', aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matBaffle = makeMat('mat_speaker_baffle', 'secondary_trim', {
        color: pal.baffle, roughness: 0.82, metalness: 0.06, microKind: 'rubber'
    });
    const matCloth = makeMat('mat_speaker_grille', 'cloth_accent', {
        color: pal.cloth, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_speaker_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_speaker_dark_metal', 'metal_hardware', {
        color: pal.stand, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCone = makeMat('mat_speaker_cone', 'primary_surface', {
        color: pal.cone, roughness: 0.38, metalness: 0.42, hdrMetalness: 0.72, microKind: 'carbon_weave'
    });
    const matDome = makeMat('mat_speaker_dome', 'glass_clear', {
        color: '#1A1D24', roughness: 0.14, metalness: 0.18, hdrClearcoat: 0.75
    });
    const matPlinth = makeMat('mat_speaker_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matRedCollar = makeMat('mat_terminal_red', 'cloth_accent', {
        color: '#C93B4B', roughness: 0.46, metalness: 0.08
    });
    const matGlow = makeMat('mat_speaker_led', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.american_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_speaker_walnut) matByName.mat_speaker_walnut.color.set(p.wood);
        if (matByName.mat_speaker_baffle) matByName.mat_speaker_baffle.color.set(p.baffle);
        if (matByName.mat_speaker_grille) matByName.mat_speaker_grille.color.set(p.cloth);
        if (matByName.mat_speaker_brass) matByName.mat_speaker_brass.color.set(p.brass);
        if (matByName.mat_speaker_dark_metal) matByName.mat_speaker_dark_metal.color.set(p.stand);
        if (matByName.mat_speaker_cone) matByName.mat_speaker_cone.color.set(p.cone);
        if (matByName.mat_speaker_plinth) matByName.mat_speaker_plinth.color.set(p.plinth);
        if (matByName.mat_speaker_led) {
            matByName.mat_speaker_led.color.set(g);
            setDayEmissive(matByName.mat_speaker_led, g, 0.35);
            setNightEmissive(matByName.mat_speaker_led, g, 1.55);
        }
    });

    // Shared lathe geometries for drivers, rear ports, feet & terminals
    const latheSeg = lodSeg(24, 14);
    const tweeterFlangeGeo = makeLatheProfile([
        [0, 0], [L.rTweeter, 0], [L.rTweeter, 0.012 * S], [L.rTweeter * 0.88, 0.017 * S],
        [L.rTweeter * 0.62, 0.013 * S], [L.rTweeterDome * 1.05, 0.004 * S], [0, 0.004 * S]
    ], latheSeg);
    const wooferRingGeo = makeLatheProfile([
        [0, 0], [L.rWoofer, 0], [L.rWoofer, 0.014 * S], [L.rWoofer * 0.90, 0.018 * S],
        [L.rWoofer * 0.82, 0.010 * S], [L.rWoofer * 0.78, 0.003 * S], [0, 0.003 * S]
    ], latheSeg);
    const wooferConeGeo = makeLatheProfile([
        [0, 0], [L.rWoofer * 0.80, 0.010 * S], [L.rWoofer * 0.60, -0.008 * S],
        [L.rWoofer * 0.34, -0.024 * S], [L.rPhasePlug * 1.15, -0.028 * S], [0, -0.028 * S]
    ], latheSeg);
    const phasePlugGeo = makeLatheProfile([
        [0, 0], [L.rPhasePlug, 0], [L.rPhasePlug * 0.92, 0.014 * S],
        [L.rPhasePlug * 0.55, 0.028 * S], [0, 0.034 * S]
    ], lodSeg(16, 10));
    const rearPortGeo = makeLatheProfile([
        [0, 0], [L.rPort * 1.28, 0], [L.rPort * 1.28, 0.010 * S], [L.rPort * 1.06, 0.014 * S],
        [L.rPort * 0.86, 0.004 * S], [L.rPort * 0.82, -0.032 * S], [0, -0.032 * S]
    ], lodSeg(18, 12));
    const coneFootGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 0.58, 0], [L.rFoot * 0.78, 0.012 * S],
        [L.rFoot, 0.032 * S], [L.rFoot, 0.044 * S], [0, 0.044 * S]
    ], lodSeg(14, 10));
    const bindingPostGeo = makeLatheProfile([
        [0, 0], [L.rPost * 1.15, 0], [L.rPost * 1.15, 0.010 * S],
        [L.rPost * 0.92, 0.022 * S], [L.rPost * 0.72, 0.026 * S], [0, 0.026 * S]
    ], lodSeg(10, 8));
    const screwGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.008 * S, 6);
    const pinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.012 * S, 8);
    const domeGeo = new THREE.SphereGeometry(L.rTweeterDome, lodSeg(16, 10), lodSeg(12, 8));
    const surroundGeo = new THREE.TorusGeometry(L.rWoofer * 0.80, 0.013 * S, 10, latheSeg);

    // Optional Showcase Plinth & Spec Plaque
    if (L.hasIsolationStands) {
        const plinth = markNamedPart(makeMesh(
            'showcase_acoustic_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 3, 2.55),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const plinthTrim = makeMesh(
            'showcase_plinth_brass_inlay',
            makeRoundedBox(L.plinthW - 0.014 * S, 0.010 * S, L.plinthD - 0.014 * S, 0.006 * S, 2, 2.5),
            matBrass
        );
        plinthTrim.position.set(0, L.plinthH - 0.002 * S, 0);
        animGroup.add(plinthTrim);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const pFoot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, coneFootGeo, matBrass);
                pFoot.position.set(sx * (L.plinthW * 0.43), 0, sz * (L.plinthD * 0.39));
                animGroup.add(pFoot);
            }
        }

        const plaqueHousing = markNamedPart(makeMesh(
            'showcase_spec_plaque_bezel',
            makeRoundedBox(0.30 * S, 0.056 * S, 0.028 * S, 0.008 * S, 2, 2.5),
            matBrass
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.008 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_speaker_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#181B22';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.brass;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F5EDE0';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('STUDIO REFERENCE II', w * 0.5, h * 0.48, w - 56);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = '600 22px sans-serif';
            ctx2d.fillText('WALNUT ACOUSTIC PAIR  ·  45Hz - 28kHz', w * 0.5, h * 0.78, w - 56);
        }, {
            width: 512, height: 128,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
            nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_spec_plaque_face', plaqueHousing, matPlaque, [0.26 * S, 0.042 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
        addAutoCollider(plinth, { name: 'col_speaker_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    // Shared Decals for Front Crest & Rear Spec Plate
    const matBrandDecal = makeCanvasDecal('mat_speaker_brand_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B1E24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('AURELIA', w * 0.5, h * 0.64, w - 48);
    }, { width: 256, height: 96, roughness: 0.30, metalness: 0.45 });

    const matRearActiveDecal = makeCanvasDecal('mat_rear_active_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#14171D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#525964';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#E8DFD0';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('ACTIVE MONITOR  R', 32, 62, w - 64);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = '600 20px sans-serif';
        ctx2d.fillText('RCA / OPTICAL / 120W RMS', 32, 106, w - 64);
        ctx2d.fillStyle = '#9BA4B0';
        ctx2d.font = '500 18px sans-serif';
        ctx2d.fillText('IMPEDANCE 8 OHM  ·  CLASS AB', 32, 146, w - 64);
    }, { width: 512, height: 192, roughness: 0.42, metalness: 0.25 });

    const matRearPassiveDecal = makeCanvasDecal('mat_rear_passive_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#14171D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#525964';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#E8DFD0';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('PASSIVE MONITOR  L', 32, 62, w - 64);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = '600 20px sans-serif';
        ctx2d.fillText('5-WAY GOLD BINDING POSTS', 32, 106, w - 64);
        ctx2d.fillStyle = '#9BA4B0';
        ctx2d.font = '500 18px sans-serif';
        ctx2d.fillText('SERIAL NO. WB-0428  ·  MATCHED', 32, 146, w - 64);
    }, { width: 512, height: 192, roughness: 0.42, metalness: 0.25 });

    // Build Left (Passive) and Right (Active) Speakers
    for (const sideIdx of [-1, 1]) {
        const tag = sideIdx < 0 ? 'l' : 'r';
        const isActive = sideIdx > 0;
        const cx = sideIdx * L.pairOffsetX;
        const spkGroup = makeGroup(`speaker_unit_${tag}`);
        spkGroup.position.set(cx, 0, 0);
        animGroup.add(spkGroup);

        // Isolation Stand or Direct Brass Feet
        if (L.hasIsolationStands) {
            const basePlate = markNamedPart(makeMesh(
                `speaker_stand_base_${tag}`,
                makeRoundedBox(L.cabW * 0.90, 0.022 * S, L.cabD * 0.88, 0.008 * S, 2, 2.5),
                matDarkMetal
            ));
            basePlate.position.set(0, L.plinthH + 0.009 * S, 0);
            spkGroup.add(basePlate);

            const topCradle = makeMesh(
                `speaker_stand_cradle_${tag}`,
                makeRoundedBox(L.cabW * 0.92, 0.020 * S, L.cabD * 0.90, 0.008 * S, 2, 2.5),
                matDarkMetal
            );
            topCradle.position.set(0, L.cabBaseY - 0.006 * S, 0);
            spkGroup.add(topCradle);

            for (const sx of [-1, 1]) {
                const xStrut = sx * (L.cabW * 0.36);
                makeStrutBetween(
                    `speaker_stand_strut_f_${tag}_${sx > 0 ? 'o' : 'i'}`,
                    [xStrut, L.plinthH + 0.016 * S, L.cabD * 0.28],
                    [xStrut, L.cabBaseY - 0.010 * S, L.cabD * 0.32],
                    0.016 * S, matDarkMetal, { embed: 0.010 * S, radialSeg: 8, parent: spkGroup }
                );
                makeStrutBetween(
                    `speaker_stand_strut_b_${tag}_${sx > 0 ? 'o' : 'i'}`,
                    [xStrut, L.plinthH + 0.016 * S, -L.cabD * 0.28],
                    [xStrut, L.cabBaseY - 0.010 * S, -L.cabD * 0.32],
                    0.016 * S, matDarkMetal, { embed: 0.010 * S, radialSeg: 8, parent: spkGroup }
                );
            }
        } else {
            for (const sx of [-1, 1]) {
                for (const sz of [-1, 1]) {
                    const foot = makeMesh(`speaker_foot_${tag}_${sx > 0 ? 'o' : 'i'}_${sz > 0 ? 'f' : 'b'}`, coneFootGeo, matBrass);
                    foot.position.set(sx * (L.cabW * 0.36), 0, sz * (L.cabD * 0.34));
                    spkGroup.add(foot);
                }
            }
        }

        // Primary Walnut Cabinet Shell
        const cabinet = markNamedPart(makeMesh(
            `speaker_cabinet_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.030 * S, 3, 2.35), 0.14),
            matWood
        ));
        cabinet.position.set(0, L.cabCenterY, 0);
        spkGroup.add(cabinet);

        // Top Acoustic Inlay Medallion (Top-Down View Polish)
        const topInlay = makeMesh(
            `speaker_top_inlay_${tag}`,
            makeRoundedBox(L.cabW * 0.42, 0.008 * S, 0.048 * S, 0.004 * S, 2, 2.5),
            matBrass
        );
        topInlay.position.set(0, L.cabBaseY + L.cabH + 0.001 * S, L.cabD * 0.22);
        spkGroup.add(topInlay);

        // Recessed Dark Satin Front Baffle
        const baffleD = 0.036 * S;
        const baffleZ = L.frontFaceZ - 0.010 * S;
        const baffle = markNamedPart(makeMesh(
            `speaker_baffle_${tag}`,
            makeRecessedPanel(L.cabW * 0.88, L.cabH * 0.90, baffleD, 0.020 * S, 0.016 * S, 0.006 * S),
            matBaffle
        ));
        baffle.position.set(0, L.cabCenterY, baffleZ);
        spkGroup.add(baffle);

        const driverFaceZ = baffleZ + baffleD * 0.5 - 0.014 * S;

        // Upper Silk-Dome Tweeter & Machined Brass Waveguide
        const tweeterFlange = markNamedPart(makeMesh(`speaker_tweeter_waveguide_${tag}`, tweeterFlangeGeo, matBrass));
        tweeterFlange.rotation.x = Math.PI * 0.5;
        tweeterFlange.position.set(0, L.tweeterY, driverFaceZ);
        spkGroup.add(tweeterFlange);

        const tweeterDome = makeMesh(`speaker_tweeter_dome_${tag}`, domeGeo, matDome);
        tweeterDome.scale.set(1, 1, 0.55);
        tweeterDome.position.set(0, L.tweeterY, driverFaceZ + 0.006 * S);
        spkGroup.add(tweeterDome);

        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const sc = makeMesh(`tweeter_screw_${tag}_${i}`, screwGeo, matDarkMetal);
            sc.rotation.x = Math.PI * 0.5;
            sc.position.set(Math.cos(ang) * L.rTweeter * 0.84, L.tweeterY + Math.sin(ang) * L.rTweeter * 0.84, driverFaceZ + 0.015 * S);
            spkGroup.add(sc);
        }

        // Lower Mid-Bass Kevlar Woofer + Rubber Surround + Brass Phase Plug
        const wooferRing = markNamedPart(makeMesh(`speaker_woofer_ring_${tag}`, wooferRingGeo, matBrass));
        wooferRing.rotation.x = Math.PI * 0.5;
        wooferRing.position.set(0, L.wooferY, driverFaceZ);
        spkGroup.add(wooferRing);

        const surround = makeMesh(`speaker_woofer_surround_${tag}`, surroundGeo, matBaffle);
        surround.position.set(0, L.wooferY, driverFaceZ + 0.010 * S);
        spkGroup.add(surround);

        const wooferCone = markNamedPart(makeMesh(`speaker_woofer_cone_${tag}`, wooferConeGeo, matCone));
        wooferCone.rotation.x = Math.PI * 0.5;
        wooferCone.position.set(0, L.wooferY, driverFaceZ + 0.006 * S);
        spkGroup.add(wooferCone);

        const phasePlug = makeMesh(`speaker_phase_plug_${tag}`, phasePlugGeo, matBrass);
        phasePlug.rotation.x = Math.PI * 0.5;
        phasePlug.position.set(0, L.wooferY, driverFaceZ - 0.020 * S);
        spkGroup.add(phasePlug);

        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2;
            const bolt = makeMesh(`woofer_bolt_${tag}_${i}`, screwGeo, matDarkMetal);
            bolt.rotation.x = Math.PI * 0.5;
            bolt.position.set(Math.cos(ang) * L.rWoofer * 0.91, L.wooferY + Math.sin(ang) * L.rWoofer * 0.91, driverFaceZ + 0.016 * S);
            spkGroup.add(bolt);
        }

        // Front Brand Plate + Active Volume Dial & Power LED
        const crestPlate = makeMesh(
            `speaker_brand_plate_${tag}`,
            makeRoundedBox(0.11 * S, 0.036 * S, 0.014 * S, 0.004 * S, 2, 2.5),
            matBrass
        );
        crestPlate.position.set(isActive ? -0.055 * S : 0, L.cabBaseY + 0.068 * S, driverFaceZ + 0.008 * S);
        spkGroup.add(crestPlate);

        mountSurfaceDecal(`speaker_brand_decal_${tag}`, crestPlate, matBrandDecal, [0.095 * S, 0.028 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: spkGroup
        });

        if (isActive) {
            const knobPivot = markNamedPart(mountPivotAtLocal('knob_vol_pivot', spkGroup, [0.095 * S, L.cabBaseY + 0.070 * S, driverFaceZ + 0.008 * S], {
                role: 'dial_rotary', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-135, 135] }
            }));
            const knobGeo = makeLatheProfile([
                [0, 0], [L.rKnob, 0], [L.rKnob, 0.022 * S], [L.rKnob * 0.86, 0.026 * S], [0, 0.026 * S]
            ], lodSeg(16, 10));
            const knobMesh = makeMesh('speaker_volume_knob', knobGeo, matBrass);
            knobMesh.rotation.x = Math.PI * 0.5;
            knobPivot.add(knobMesh);
            knobGeo.dispose();

            const knobTick = makeMesh('speaker_volume_tick', makeRoundedBox(0.004 * S, 0.012 * S, 0.006 * S, 0.001 * S, 1, 2.2), matDarkMetal);
            knobTick.position.set(0, L.rKnob * 0.52, 0.025 * S);
            knobPivot.add(knobTick);

            const ledRing = makeMesh('speaker_power_led_bezel', makeRoundedBox(0.026 * S, 0.014 * S, 0.010 * S, 0.003 * S, 2, 2.4), matDarkMetal);
            ledRing.position.set(0.032 * S, L.cabBaseY + 0.070 * S, driverFaceZ + 0.006 * S);
            spkGroup.add(ledRing);

            const ledCore = markNamedPart(makeMesh('speaker_power_led_core', makeRoundedBox(0.016 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.2), matGlow, false));
            ledCore.position.set(0.032 * S, L.cabBaseY + 0.070 * S, driverFaceZ + 0.010 * S);
            spkGroup.add(ledCore);
        }

        // Magnetic Acoustic Grille (or Exposed Corner Receiver Pins)
        if (L.hasGrilles) {
            const grilleFrame = markNamedPart(makeMesh(
                `speaker_acoustic_grille_${tag}`,
                makeRoundedBox(L.cabW * 0.84, L.cabH * 0.82, 0.022 * S, 0.014 * S, 2, 2.5),
                matCloth
            ));
            grilleFrame.position.set(0, L.cabCenterY + 0.012 * S, L.frontFaceZ + 0.022 * S);
            spkGroup.add(grilleFrame);

            const grilleBadge = makeMesh(
                `speaker_grille_badge_${tag}`,
                makeRoundedBox(0.068 * S, 0.022 * S, 0.008 * S, 0.003 * S, 2, 2.4),
                matBrass
            );
            grilleBadge.position.set(0, L.cabBaseY + 0.095 * S, L.frontFaceZ + 0.035 * S);
            spkGroup.add(grilleBadge);
        } else {
            for (const sx of [-1, 1]) {
                for (const sy of [-1, 1]) {
                    const pin = makeMesh(`grille_pin_${tag}_${sx > 0 ? 'o' : 'i'}_${sy > 0 ? 't' : 'b'}`, pinGeo, matBrass);
                    pin.rotation.x = Math.PI * 0.5;
                    pin.position.set(sx * (L.cabW * 0.37), L.cabCenterY + sy * (L.cabH * 0.39), driverFaceZ + 0.010 * S);
                    spkGroup.add(pin);
                }
            }
        }

        // Rear 3/4 Acoustic Polish: Flared Bass-Reflex Port + Amplifier/Terminal Bay
        const rearPort = markNamedPart(makeMesh(`speaker_rear_port_${tag}`, rearPortGeo, matBaffle));
        rearPort.rotation.x = -Math.PI * 0.5;
        rearPort.position.set(0, L.tweeterY - 0.02 * S, L.rearFaceZ + 0.006 * S);
        spkGroup.add(rearPort);

        const rearPlateD = 0.024 * S;
        const rearPlate = markNamedPart(makeMesh(
            `speaker_rear_plate_${tag}`,
            makeRecessedPanel(L.cabW * 0.72, L.cabH * 0.44, rearPlateD, 0.018 * S, 0.010 * S, 0.005 * S),
            matDarkMetal
        ));
        rearPlate.rotation.y = Math.PI;
        rearPlate.position.set(0, L.cabBaseY + L.cabH * 0.30, L.rearFaceZ + 0.004 * S);
        spkGroup.add(rearPlate);

        mountSurfaceDecal(`speaker_rear_label_${tag}`, rearPlate, isActive ? matRearActiveDecal : matRearPassiveDecal, [L.cabW * 0.58, 0.088 * S], {
            face: '-z', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.068 * S], parent: spkGroup
        });

        // Gold Binding Posts (Positive Red + Negative Black)
        for (const [idx, px] of [-0.045 * S, 0.045 * S].entries()) {
            const postY = L.cabBaseY + L.cabH * 0.21;
            const collar = makeMesh(`terminal_collar_${tag}_${idx}`, bindingPostGeo, idx === 0 ? matRedCollar : matBaffle);
            collar.rotation.x = -Math.PI * 0.5;
            collar.position.set(px, postY, L.rearFaceZ - 0.004 * S);
            spkGroup.add(collar);

            const cap = makeMesh(`terminal_cap_${tag}_${idx}`, screwGeo, matBrass);
            cap.rotation.x = -Math.PI * 0.5;
            cap.position.set(px, postY, L.rearFaceZ - 0.028 * S);
            spkGroup.add(cap);
        }

        // Active Rear Amplifier Heatsink Fins
        if (isActive) {
            const finGeo = makeRoundedBox(0.010 * S, 0.105 * S, 0.026 * S, 0.002 * S, 1, 2.2);
            for (let f = -2; f <= 2; f++) {
                const fin = makeMesh(`amp_heatsink_fin_${f + 2}`, finGeo, matDarkMetal);
                fin.position.set(f * 0.024 * S, L.cabBaseY + L.cabH * 0.42, L.rearFaceZ - 0.012 * S);
                spkGroup.add(fin);
            }
            finGeo.dispose();
        }

        addAutoCollider(spkGroup, { name: `col_speaker_${tag}`, type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    tweeterFlangeGeo.dispose();
    wooferRingGeo.dispose();
    wooferConeGeo.dispose();
    phasePlugGeo.dispose();
    rearPortGeo.dispose();
    coneFootGeo.dispose();
    bindingPostGeo.dispose();
    screwGeo.dispose();
    pinGeo.dispose();
    domeGeo.dispose();
    surroundGeo.dispose();

    addSocket('label_anchor', animGroup, [0, L.cabBaseY + L.cabH + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}