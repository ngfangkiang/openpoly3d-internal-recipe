// Asset: winter_boots | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Hero vinyl-chibi Alpine Shearling Winter Boots pair with lugged soles, brass speed hooks,
// woven laces, optional plush fur collars, and studio display plinth with 512px spec plaque.

export const meta = {
    id: 'winter_boots',
    name: 'Alpine Shearling Winter Boots',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'product_display'],
    sceneTags: ['winter', 'boots', 'footwear', 'ecommerce', 'product', 'shearling', 'leather', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'chestnut_shearling', options: ['chestnut_shearling', 'alpine_charcoal', 'berry_expedition'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.15 },
        hasFurCollar: { type: 'boolean', group: 'structure', default: true },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Chestnut Shearling Hero', values: { colorway: 'chestnut_shearling', accentColor: '', shaftHeight: 1.0, hasFurCollar: true, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Trail Boot', values: { colorway: 'alpine_charcoal', accentColor: '', shaftHeight: 0.8, hasFurCollar: false, hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Tall Berry Expedition', values: { colorway: 'berry_expedition', accentColor: '', shaftHeight: 1.25, hasFurCollar: true, hasPedestal: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Showcase Edition', values: { colorway: 'alpine_charcoal', accentColor: '#00E5FF', shaftHeight: 1.0, hasFurCollar: true, hasPedestal: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Rolled-Collar Hiker', values: { colorway: 'chestnut_shearling', accentColor: '#FF9E2C', shaftHeight: 1.1, hasFurCollar: false, hasPedestal: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['knitted_winter_beanie', 'insulated_puffer_jacket', 'alpine_ski_goggles', 'thermos_camp_flask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube, makeSmoothBlob, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['chestnut_shearling', 'alpine_charcoal', 'berry_expedition'], 'chestnut_shearling');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftHeight = clamp(options.shaftHeight, 0.8, 1.25, 1.0);
    const hasFurCollar = options.hasFurCollar !== undefined ? Boolean(options.hasFurCollar) : true;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, shaftHeight, hasFurCollar, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        chestnut_shearling: {
            leather: '#9C5A34', suede: '#6E3E22', fur: '#FFF6E5', rubber: '#2B2F36',
            welt: '#C99A63', hardware: '#D4A24C', lace: '#E6B85C', plinth: '#362E29', glow: '#FF9E2C'
        },
        alpine_charcoal: {
            leather: '#3E4652', suede: '#282E38', fur: '#E6EEF5', rubber: '#1F2329',
            welt: '#6E7885', hardware: '#B8C4D0', lace: '#C93B4B', plinth: '#232832', glow: '#00E5FF'
        },
        berry_expedition: {
            leather: '#A8364A', suede: '#6E2232', fur: '#FFF1E2', rubber: '#2C282E',
            welt: '#C48C58', hardware: '#D4A24C', lace: '#FFF6E5', plinth: '#32262B', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.chestnut_shearling;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.96 * S,
        plinthH: hasPedestal ? 0.13 * S : 0,
        plinthD: 0.72 * S,
        soleW: 0.24 * S,
        soleL: 0.50 * S,
        lugH: 0.022 * S,
        soleH: 0.044 * S,
        heelH: 0.030 * S,
        weltH: 0.026 * S,
        vampH: 0.145 * S,
        rShaft: 0.118 * S,
        shaftH: 0.34 * S * shaftHeight,
        rEyelet: 0.013 * S,
        rLace: 0.0085 * S,
        rCollar: 0.046 * S,
        pairHalfX: 0.205 * S
    });

    const bootBaseY = hasPedestal ? (L.plinthH - 0.004 * S) : 0;
    const vampBaseY = L.lugH + L.soleH + L.weltH - 0.012 * S;
    const shaftBaseY = vampBaseY + L.vampH * 0.42;
    const shaftCenterZ = -L.soleL * 0.13;

    const matLeather = makeMat('mat_boot_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.62, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
    });
    const matSuede = makeMat('mat_boot_suede', 'secondary_trim', {
        color: pal.suede, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFur = makeMat('mat_boot_fur', 'cloth_accent', {
        color: pal.fur, roughness: 0.90, metalness: 0.0, microKind: 'cloth'
    });
    const matRubber = makeMat('mat_boot_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.03, microKind: 'rubber'
    });
    const matWelt = makeMat('mat_boot_welt', 'wood_natural', {
        color: pal.welt, roughness: 0.72, metalness: 0.02, microKind: 'leather'
    });
    const matHardware = makeMat('mat_boot_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matLace = makeMat('mat_boot_lace', 'cloth_accent', {
        color: pal.lace, roughness: 0.82, metalness: 0.0, microKind: 'cloth'
    });
    const matPlinth = makeMat('mat_boot_plinth', 'wood_natural', {
        color: pal.plinth, roughness: 0.76, metalness: 0.04, microKind: 'wood'
    });
    const matGlow = makeMat('mat_boot_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.chestnut_shearling;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_boot_leather) matByName.mat_boot_leather.color.set(p.leather);
        if (matByName.mat_boot_suede) matByName.mat_boot_suede.color.set(p.suede);
        if (matByName.mat_boot_fur) matByName.mat_boot_fur.color.set(p.fur);
        if (matByName.mat_boot_rubber) matByName.mat_boot_rubber.color.set(p.rubber);
        if (matByName.mat_boot_welt) matByName.mat_boot_welt.color.set(p.welt);
        if (matByName.mat_boot_hardware) matByName.mat_boot_hardware.color.set(p.hardware);
        if (matByName.mat_boot_lace) matByName.mat_boot_lace.color.set(p.lace);
        if (matByName.mat_boot_plinth) matByName.mat_boot_plinth.color.set(p.plinth);
        if (matByName.mat_boot_glow) {
            matByName.mat_boot_glow.color.set(g);
            setDayEmissive(matByName.mat_boot_glow, g, 0.25);
            setNightEmissive(matByName.mat_boot_glow, g, 1.45);
        }
    });

    if (hasPedestal) {
        const plinthBase = markNamedPart(makeMesh('boots_plinth_base', makeRoundedBox(L.plinthW, L.plinthH * 0.72, L.plinthD, 0.032 * S, 3, 2.6), matPlinth));
        plinthBase.position.set(0, L.plinthH * 0.36 + 0.018 * S, 0);
        animGroup.add(plinthBase);

        const plinthDeck = markNamedPart(makeMesh('boots_plinth_deck', makeRoundedBox(L.plinthW * 0.92, L.plinthH * 0.34, L.plinthD * 0.90, 0.022 * S, 3, 2.6), matSuede));
        plinthDeck.position.set(0, L.plinthH - L.plinthH * 0.17, 0);
        animGroup.add(plinthDeck);

        const ledRim = makeMesh('boots_plinth_led_strip', makeRoundedBox(L.plinthW * 0.94, 0.014 * S, L.plinthD * 0.92, 0.006 * S, 2, 2.4), matGlow, false);
        ledRim.position.set(0, L.plinthH * 0.70, 0);
        animGroup.add(ledRim);

        const footGeo = makeRoundedBox(0.11 * S, 0.024 * S, 0.11 * S, 0.008 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`boots_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
                foot.position.set(sx * (L.plinthW * 0.40), 0.012 * S, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueBezel = markNamedPart(makeMesh('boots_plaque_bezel', makeRoundedBox(0.35 * S, 0.088 * S, 0.036 * S, 0.010 * S, 2, 2.5), matHardware));
        mountOnBounds(plaqueBezel, plinthBase, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_boots_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#181C24';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 48px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('ALPINE SHEARLING', w * 0.5, h * 0.46, w - 64);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 30px sans-serif';
            ctx2d.fillText('-25C THERMAL · WATERPROOF', w * 0.5, h * 0.78, w - 64);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('boots_plaque_face', plaqueBezel, matPlaque, [0.30 * S, 0.064 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const rearVent = makeMesh('boots_plinth_rear_badge', makeRecessedPanel(0.28 * S, 0.058 * S, 0.028 * S, 0.014 * S, 0.014 * S, 0.005 * S), matHardware);
        rearVent.rotation.y = Math.PI;
        rearVent.position.set(0, L.plinthH * 0.42, -L.plinthD * 0.5 - 0.004 * S);
        animGroup.add(rearVent);
    }

    const soleGeo = makeRoundedBox(L.soleW, L.soleH, L.soleL, 0.024 * S, 2, 2.5);
    const heelGeo = makeRoundedBox(L.soleW * 0.90, L.heelH, L.soleL * 0.34, 0.016 * S, 2, 2.5);
    const lugGeo = makeRoundedBox(L.soleW * 0.84, L.lugH + 0.008 * S, 0.036 * S, 0.007 * S, 2, 2.4);
    const weltGeo = makeRoundedBox(L.soleW + 0.014 * S, L.weltH, L.soleL + 0.014 * S, 0.020 * S, 2, 2.5);

    const vampGeo = makeLoftSurface(
        [
            [0, vampBaseY + L.vampH * 0.54, -L.soleL * 0.36],
            [0, vampBaseY + L.vampH * 0.60, -L.soleL * 0.06],
            [0, vampBaseY + L.vampH * 0.44, L.soleL * 0.23],
            [0, vampBaseY + L.vampH * 0.26, L.soleL * 0.44]
        ],
        [
            { t: 0.0, profile: 'circle', scaleX: L.soleW * 0.44, scaleY: L.vampH * 0.68 },
            { t: 0.36, profile: 'circle', scaleX: L.soleW * 0.48, scaleY: L.vampH * 0.82 },
            { t: 0.72, profile: 'circle', scaleX: L.soleW * 0.47, scaleY: L.vampH * 0.66 },
            { t: 1.0, profile: 'circle', scaleX: L.soleW * 0.28, scaleY: L.vampH * 0.30 }
        ],
        { tubularSeg: 14, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
    );

    const shaftGeo = makeLatheProfile([
        [0, 0],
        [L.rShaft * 1.04, 0],
        [L.rShaft * 0.96, L.shaftH * 0.24],
        [L.rShaft * 0.92, L.shaftH * 0.58],
        [L.rShaft * 1.02, L.shaftH * 0.90],
        [L.rShaft * 1.05, L.shaftH],
        [L.rShaft * 0.78, L.shaftH],
        [L.rShaft * 0.72, L.shaftH * 0.80],
        [0, L.shaftH * 0.78]
    ], 16, [0.92, 1.0, 1.06]);

    const liningGeo = makeLatheProfile([
        [0, L.shaftH * 0.74],
        [L.rShaft * 0.76, L.shaftH * 0.74],
        [L.rShaft * 0.80, L.shaftH * 0.98],
        [L.rShaft * 0.68, L.shaftH * 0.98],
        [L.rShaft * 0.64, L.shaftH * 0.79],
        [0, L.shaftH * 0.78]
    ], 14, [0.90, 1.0, 1.04]);

    const toeCapGeo = makeRoundedBox(L.soleW * 0.84, L.vampH * 0.56, L.soleL * 0.25, 0.036 * S, 2, 2.5);
    const heelCounterGeo = makeRoundedBox(L.soleW * 0.88, L.vampH * 0.82, L.soleL * 0.28, 0.034 * S, 2, 2.5);
    const tongueGeo = makeRoundedBox(L.rShaft * 1.08, L.shaftH * 0.90, 0.044 * S, 0.016 * S, 2, 2.5);
    const eyestayGeo = makeRoundedBox(0.034 * S, L.shaftH * 0.78, 0.024 * S, 0.008 * S, 2, 2.4);
    const backstayGeo = makeRoundedBox(0.044 * S, L.shaftH * 0.92, 0.024 * S, 0.008 * S, 2, 2.4);
    const eyeletGeo = new THREE.TorusGeometry(L.rEyelet, 0.0045 * S, 6, 10);
    const strapRingGeo = new THREE.TorusGeometry(L.rShaft * 0.98, 0.014 * S, 6, 18);
    const buckleFrameGeo = makeRoundedBox(0.022 * S, 0.056 * S, 0.046 * S, 0.006 * S, 2, 2.4);
    const collarPipingGeo = new THREE.TorusGeometry(L.rShaft * 0.98, 0.026 * S, 8, 18);

    const bootConfigs = [
        { side: 'l', x: L.pairHalfX, z: 0.035 * S, rotY: 0.16, hasTag: true },
        { side: 'r', x: -L.pairHalfX, z: -0.035 * S, rotY: -0.22, hasTag: false }
    ];

    for (const cfg of bootConfigs) {
        const bootGroup = markNamedPart(makeGroup(`winter_boot_${cfg.side}`));
        bootGroup.position.set(cfg.x, bootBaseY, cfg.z);
        bootGroup.rotation.y = cfg.rotY;
        animGroup.add(bootGroup);

        const sole = makeMesh(`boot_${cfg.side}_sole`, soleGeo, matRubber);
        sole.position.set(0, L.lugH + L.soleH * 0.5, 0);
        const heel = makeMesh(`boot_${cfg.side}_heel_block`, heelGeo, matRubber);
        heel.position.set(0, L.lugH + L.heelH * 0.5 - 0.002 * S, -L.soleL * 0.31);
        const welt = makeMesh(`boot_${cfg.side}_welt`, weltGeo, matWelt);
        welt.position.set(0, L.lugH + L.soleH + L.weltH * 0.5 - 0.006 * S, 0);
        bootGroup.add(sole, heel, welt);

        const lugZs = [-0.36, -0.18, 0.02, 0.20, 0.36];
        for (let i = 0; i < lugZs.length; i++) {
            const lug = makeMesh(`boot_${cfg.side}_lug_${i + 1}`, lugGeo, matRubber);
            lug.position.set(0, L.lugH * 0.5 + 0.004 * S, lugZs[i] * L.soleL);
            bootGroup.add(lug);
        }

        const vamp = makeMesh(`boot_${cfg.side}_vamp`, vampGeo, matLeather);
        const toeCap = makeMesh(`boot_${cfg.side}_toe_bumper`, toeCapGeo, matSuede);
        toeCap.position.set(0, vampBaseY + L.vampH * 0.30, L.soleL * 0.34);
        const heelCounter = makeMesh(`boot_${cfg.side}_heel_counter`, heelCounterGeo, matSuede);
        heelCounter.position.set(0, vampBaseY + L.vampH * 0.44, -L.soleL * 0.34);
        bootGroup.add(vamp, toeCap, heelCounter);

        const shaft = makeMesh(`boot_${cfg.side}_shaft`, shaftGeo, matLeather);
        shaft.position.set(0, shaftBaseY, shaftCenterZ);
        const lining = makeMesh(`boot_${cfg.side}_lining`, liningGeo, matFur);
        lining.position.set(0, shaftBaseY, shaftCenterZ);
        bootGroup.add(shaft, lining);

        const tongue = makeMesh(`boot_${cfg.side}_tongue`, tongueGeo, matSuede);
        tongue.position.set(0, shaftBaseY + L.shaftH * 0.50, shaftCenterZ + L.rShaft * 0.92);
        tongue.rotation.x = 0.14;
        bootGroup.add(tongue);

        const backstay = makeMesh(`boot_${cfg.side}_backstay`, backstayGeo, matSuede);
        backstay.position.set(0, shaftBaseY + L.shaftH * 0.46, shaftCenterZ - L.rShaft * 1.02);
        bootGroup.add(backstay);

        const pullLoopGeo = makeTaperedTube([
            [0, shaftBaseY + L.shaftH * 0.86, shaftCenterZ - L.rShaft * 0.96],
            [0, shaftBaseY + L.shaftH * 0.98, shaftCenterZ - L.rShaft * 1.24],
            [0, shaftBaseY + L.shaftH * 1.06, shaftCenterZ - L.rShaft * 1.18],
            [0, shaftBaseY + L.shaftH * 0.94, shaftCenterZ - L.rShaft * 0.94]
        ], 0.011 * S, 10, 6);
        bootGroup.add(makeMesh(`boot_${cfg.side}_pull_loop`, pullLoopGeo, matLace));

        const stayOffsetX = L.rShaft * 0.56;
        const stayZ = shaftCenterZ + L.rShaft * 1.02;
        for (const sx of [-1, 1]) {
            const stay = makeMesh(`boot_${cfg.side}_eyestay_${sx > 0 ? 'l' : 'r'}`, eyestayGeo, matSuede);
            stay.position.set(sx * stayOffsetX, shaftBaseY + L.shaftH * 0.46, stayZ);
            stay.rotation.y = sx * 0.28;
            bootGroup.add(stay);
        }

        const laceRows = 4;
        for (let r = 0; r < laceRows; r++) {
            const u = 0.16 + (r / (laceRows - 1)) * 0.64;
            const yRow = shaftBaseY + L.shaftH * u;
            const zRow = stayZ + 0.016 * S - u * 0.012 * S;
            for (const sx of [-1, 1]) {
                const hook = makeMesh(`boot_${cfg.side}_eyelet_${r + 1}_${sx > 0 ? 'l' : 'r'}`, eyeletGeo, matHardware);
                hook.position.set(sx * stayOffsetX, yRow, zRow);
                hook.rotation.y = sx * 0.45;
                bootGroup.add(hook);
            }
            const crossPts = [
                [-stayOffsetX, yRow, zRow + 0.004 * S],
                [0, yRow + 0.012 * S, zRow + 0.022 * S],
                [stayOffsetX, yRow, zRow + 0.004 * S]
            ];
            bootGroup.add(makeMesh(`boot_${cfg.side}_lace_${r + 1}`, makeTaperedTube(crossPts, L.rLace, 8, 6), matLace));
        }

        const topLaceY = shaftBaseY + L.shaftH * 0.80;
        const topLaceZ = stayZ + 0.018 * S;
        for (const sx of [-1, 1]) {
            const bowPts = [
                [0, topLaceY, topLaceZ],
                [sx * 0.048 * S, topLaceY + 0.028 * S, topLaceZ + 0.024 * S],
                [sx * 0.062 * S, topLaceY - 0.018 * S, topLaceZ + 0.016 * S],
                [0, topLaceY - 0.006 * S, topLaceZ + 0.004 * S]
            ];
            bootGroup.add(makeMesh(`boot_${cfg.side}_bow_${sx > 0 ? 'l' : 'r'}`, makeTaperedTube(bowPts, L.rLace * 0.95, 10, 6), matLace));
        }

        const ankleStrap = makeMesh(`boot_${cfg.side}_ankle_strap`, strapRingGeo, matSuede);
        ankleStrap.position.set(0, shaftBaseY + L.shaftH * 0.24, shaftCenterZ);
        ankleStrap.rotation.x = Math.PI * 0.5;
        ankleStrap.scale.set(0.95, 1.08, 1.0);
        const outerSign = cfg.side === 'l' ? 1 : -1;
        const buckle = makeMesh(`boot_${cfg.side}_buckle`, buckleFrameGeo, matHardware);
        buckle.position.set(outerSign * (L.rShaft * 0.96), shaftBaseY + L.shaftH * 0.24, shaftCenterZ + 0.012 * S);
        bootGroup.add(ankleStrap, buckle);

        if (hasFurCollar) {
            const puffCount = 9;
            for (let p = 0; p < puffCount; p++) {
                const ang = (p / puffCount) * Math.PI * 2;
                const px = Math.sin(ang) * L.rShaft * 0.92;
                const pz = shaftCenterZ + Math.cos(ang) * L.rShaft * 1.02;
                const py = shaftBaseY + L.shaftH + 0.008 * S + (rand() - 0.5) * 0.010 * S;
                const puffGeo = makeSmoothBlob(L.rCollar * (0.94 + rand() * 0.14), {
                    wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.8, scaleX: 1.08, scaleY: 0.88, scaleZ: 1.05, seed: Math.floor(rand() * 1000)
                });
                const puff = makeMesh(`boot_${cfg.side}_fur_puff_${p + 1}`, puffGeo, matFur);
                puff.position.set(px, py, pz);
                puff.rotation.set((rand() - 0.5) * 0.24, ang, (rand() - 0.5) * 0.24);
                bootGroup.add(puff);
            }
        } else {
            const collarRoll = makeMesh(`boot_${cfg.side}_rolled_collar`, collarPipingGeo, matSuede);
            collarRoll.position.set(0, shaftBaseY + L.shaftH, shaftCenterZ);
            collarRoll.rotation.x = Math.PI * 0.5;
            collarRoll.scale.set(0.92, 1.06, 1.0);
            bootGroup.add(collarRoll);
        }

        if (cfg.hasTag) {
            const tagCord = makeMesh('boot_l_hangtag_cord', makeTaperedTube([
                [stayOffsetX, topLaceY, topLaceZ],
                [L.rShaft * 0.96, topLaceY - 0.03 * S, shaftCenterZ + 0.06 * S],
                [L.rShaft * 1.12, topLaceY - 0.09 * S, shaftCenterZ + 0.05 * S]
            ], 0.004 * S, 8, 6), matHardware);
            const hangTag = markNamedPart(makeMesh('boot_l_hangtag', makeRoundedBox(0.012 * S, 0.082 * S, 0.056 * S, 0.004 * S, 2, 2.4), matWelt));
            hangTag.position.set(L.rShaft * 1.14, topLaceY - 0.125 * S, shaftCenterZ + 0.05 * S);
            hangTag.rotation.set(0.08, 0.12, -0.18);
            bootGroup.add(tagCord, hangTag);
        }
    }

    soleGeo.dispose();
    heelGeo.dispose();
    lugGeo.dispose();
    weltGeo.dispose();
    vampGeo.dispose();
    shaftGeo.dispose();
    liningGeo.dispose();
    toeCapGeo.dispose();
    heelCounterGeo.dispose();
    tongueGeo.dispose();
    eyestayGeo.dispose();
    backstayGeo.dispose();
    eyeletGeo.dispose();
    strapRingGeo.dispose();
    buckleFrameGeo.dispose();
    collarPipingGeo.dispose();

    const topY = bootBaseY + shaftBaseY + L.shaftH + (hasFurCollar ? L.rCollar : 0.03 * S);
    addSocket('label_anchor', animGroup, [0, topY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_winter_boots_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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