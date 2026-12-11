// Asset: shakuhachi_bamboo_flute | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Traditional Japanese 1.8-shaku madake bamboo shakuhachi on an artisan lacquer display stand.
// Features 7-node hollow-bore culm, utaguchi horn inlay, 4+1 finger/thumb holes, rattan bindings & skinned silk tassel.

export const meta = {
    id: 'shakuhachi_bamboo_flute',
    name: 'Shakuhachi Bamboo Flute',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'musical_instrument', 'museum_display'],
    sceneTags: ['shakuhachi', 'bamboo', 'flute', 'instrument', 'japanese', 'artisan', 'showcase', 'vinyl_chibi'],
    region: ['east_asia', 'japan'],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aged_madake', options: ['aged_madake', 'smoked_susudake', 'jade_lacquer'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fluteLength: { type: 'number', group: 'proportion', default: 0.92, min: 0.76, max: 1.12, step: 0.06 },
        bindingCount: { type: 'integer', group: 'structure', default: 3, min: 1, max: 5, step: 1 },
        hasSilkTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Aged Madake Concert',
            values: { colorway: 'aged_madake', accentColor: '', fluteLength: 0.92, bindingCount: 3, hasSilkTassel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimal Jade Flute',
            values: { colorway: 'jade_lacquer', accentColor: '', fluteLength: 0.76, bindingCount: 1, hasSilkTassel: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Smoked Susudake',
            values: { colorway: 'smoked_susudake', accentColor: '', fluteLength: 1.12, bindingCount: 5, hasSilkTassel: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Gallery Night Display',
            values: { colorway: 'aged_madake', accentColor: '#FF9E2C', fluteLength: 0.98, bindingCount: 4, hasSilkTassel: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Zen Studio Bare Culm',
            values: { colorway: 'smoked_susudake', accentColor: '#38D9A9', fluteLength: 0.88, bindingCount: 2, hasSilkTassel: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['koto_zither_stand', 'taiko_concert_drum', 'shamisen_lute_display', 'japanese_tea_ceremony_tray'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeBonePivot, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeSmoothBlob,
        makeSkinnedTube, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aged_madake', 'smoked_susudake', 'jade_lacquer'], 'aged_madake');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fluteLength = clamp(options.fluteLength, 0.76, 1.12, 0.92);
    const bindingCount = clampInt(options.bindingCount, 1, 5, 3);
    const hasSilkTassel = options.hasSilkTassel !== undefined ? Boolean(options.hasSilkTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, fluteLength, bindingCount, hasSilkTassel, nightMode, scale: S });

    const PALETTES = {
        aged_madake: {
            bamboo: '#C99A52', bambooDark: '#8C5E2A', urushi: '#9E2228', stand: '#3A2418',
            velvet: '#7A2028', brass: '#D4A24C', inlay: '#F4EBD6', rattan: '#5C3A1E', glow: '#FF9E2C'
        },
        smoked_susudake: {
            bamboo: '#6E4224', bambooDark: '#422512', urushi: '#7A1C22', stand: '#24272F',
            velvet: '#29487A', brass: '#C2CDD8', inlay: '#F2E9D5', rattan: '#3D2616', glow: '#FFB347'
        },
        jade_lacquer: {
            bamboo: '#98A85A', bambooDark: '#5F6E32', urushi: '#8C1E26', stand: '#2B1B1D',
            velvet: '#A87424', brass: '#E0B050', inlay: '#2B2420', rattan: '#4E4424', glow: '#38D9A9'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.aged_madake;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const culmLen = fluteLength * S;
    const halfL = culmLen * 0.5;
    const footH = 0.026 * S;
    const plinthH = 0.095 * S;
    const plinthTopY = footH - 0.008 * S + plinthH;
    const cradleH = 0.245 * S;
    const fluteY = plinthTopY - 0.014 * S + cradleH - 0.004 * S;

    const L = strictLayout({
        S,
        culmLen,
        halfL,
        rRootOuter: 0.044 * S,
        rRootInner: 0.020 * S,
        rMidOuter: 0.030 * S,
        rTopOuter: 0.027 * S,
        rTopInner: 0.017 * S,
        footH,
        plinthW: Math.max(0.70 * S, culmLen * 0.86),
        plinthH,
        plinthD: 0.30 * S,
        plinthTopY,
        cradleH,
        cradleX: culmLen * 0.275,
        fluteY,
        tasselX: culmLen * 0.06,
        tasselLen: 0.145 * S,
        bindingCount
    });

    const evalCulmRadius = (xVal) => {
        const u = clamp((xVal + L.halfL) / L.culmLen, 0, 1, 0.5);
        const rootFlare = u < 0.18 ? Math.pow((0.18 - u) / 0.18, 1.8) * (L.rRootOuter - L.rMidOuter) : 0;
        const bodyTaper = L.rMidOuter * (1 - u) + L.rTopOuter * u;
        return bodyTaper + rootFlare;
    };

    const matBamboo = makeMat('mat_flute_bamboo', 'wood_natural', {
        color: pal.bamboo, roughness: 0.44, metalness: 0.04, hdrClearcoat: 0.35
    });
    const matBambooDark = makeMat('mat_flute_bamboo_dark', 'wood_natural', {
        color: pal.bambooDark, roughness: 0.62, metalness: 0.02
    });
    const matUrushi = makeMat('mat_flute_urushi', 'primary_surface', {
        color: pal.urushi, roughness: 0.14, metalness: 0.08, hdrClearcoat: 0.82
    });
    const matStand = makeMat('mat_flute_stand', 'wood_natural', {
        color: pal.stand, roughness: 0.34, metalness: 0.06, hdrClearcoat: 0.55
    });
    const matVelvet = makeMat('mat_flute_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_flute_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matInlay = makeMat('mat_flute_inlay', 'secondary_trim', {
        color: pal.inlay, roughness: 0.20, metalness: 0.04, microKind: 'horn_bone'
    });
    const matRattan = makeMat('mat_flute_rattan', 'secondary_trim', {
        color: pal.rattan, roughness: 0.76, metalness: 0.02, microKind: 'woven_basket'
    });
    const matGlow = makeMat('mat_flute_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aged_madake;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_flute_bamboo) matByName.mat_flute_bamboo.color.set(p.bamboo);
        if (matByName.mat_flute_bamboo_dark) matByName.mat_flute_bamboo_dark.color.set(p.bambooDark);
        if (matByName.mat_flute_urushi) matByName.mat_flute_urushi.color.set(p.urushi);
        if (matByName.mat_flute_stand) matByName.mat_flute_stand.color.set(p.stand);
        if (matByName.mat_flute_velvet) matByName.mat_flute_velvet.color.set(p.velvet);
        if (matByName.mat_flute_brass) matByName.mat_flute_brass.color.set(p.brass);
        if (matByName.mat_flute_inlay) matByName.mat_flute_inlay.color.set(p.inlay);
        if (matByName.mat_flute_rattan) matByName.mat_flute_rattan.color.set(p.rattan);
        if (matByName.mat_flute_glow) {
            matByName.mat_flute_glow.color.set(g);
            setDayEmissive(matByName.mat_flute_glow, g, 0.20);
            setNightEmissive(matByName.mat_flute_glow, g, 1.45);
        }
    });

    // ---- 1. Artisan Lacquer Plinth & Velvet Tray ----
    const plinth = markNamedPart(makeMesh(
        'showcase_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, 3, roleProfile.smoothness),
        matStand
    ));
    plinth.position.set(0, L.plinthTopY - L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthTray = markNamedPart(makeMesh(
        'showcase_plinth_tray',
        makeRecessedPanel(L.plinthW - 0.08 * S, 0.022 * S, L.plinthD - 0.07 * S, 0.018 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' }),
        matStand
    ));
    plinthTray.position.set(0, L.plinthTopY + 0.004 * S, 0);
    animGroup.add(plinthTray);

    const velvetPad = makeMesh(
        'showcase_velvet_pad',
        makeRoundedBox(L.plinthW - 0.13 * S, 0.010 * S, L.plinthD - 0.12 * S, 0.004 * S, 1, 2.4),
        matVelvet
    );
    velvetPad.position.set(0, L.plinthTopY + 0.006 * S, 0);
    animGroup.add(velvetPad);

    const rearRecess = makeMesh(
        'showcase_plinth_rear_recess',
        makeRecessedPanel(L.plinthW * 0.56, L.plinthH * 0.58, 0.024 * S, 0.016 * S, 0.014 * S, 0.004 * S),
        matStand
    );
    rearRecess.rotation.y = Math.PI;
    rearRecess.position.set(0, L.plinthTopY - L.plinthH * 0.5, -L.plinthD * 0.5 - 0.002 * S);
    animGroup.add(rearRecess);

    const glowStrip = makeMesh(
        'showcase_plinth_glow_strip',
        makeRoundedBox(L.plinthW - 0.14 * S, 0.010 * S, L.plinthD - 0.08 * S, 0.004 * S, 1, 2.5),
        matGlow,
        false
    );
    glowStrip.position.set(0, L.footH - 0.006 * S, 0);
    animGroup.add(glowStrip);

    const footGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.028 * S, 0.010 * S], [0.022 * S, L.footH], [0, L.footH]], 10);
    const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.024 * S, 0.036 * S, 0.006 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.plinthW * 0.5 - 0.065 * S);
            const fz = sz * (L.plinthD * 0.5 - 0.055 * S);
            const foot = makeMesh(`showcase_plinth_foot_${tag}`, footGeo, matBrass);
            foot.position.set(fx, 0, fz);
            const cap = makeMesh(`showcase_plinth_corner_cap_${tag}`, cornerCapGeo, matBrass);
            cap.position.set(sx * (L.plinthW * 0.5 - 0.014 * S), L.plinthTopY - 0.016 * S, sz * (L.plinthD * 0.5 - 0.014 * S));
            animGroup.add(foot, cap);
        }
    }
    footGeo.dispose();
    cornerCapGeo.dispose();

    // Front brass calligraphic spec plaque
    const plaqueHousing = markNamedPart(makeMesh(
        'showcase_plaque_bezel',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.068 * S, 0.026 * S, 0.008 * S, 2, 2.5)),
        matBrass
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.008 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_flute_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B1410';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        // Red hanko craftsman seal
        ctx2d.fillStyle = '#B8323A';
        ctx2d.fillRect(30, h * 0.24, 58, 58);
        ctx2d.strokeStyle = '#F4EBD6';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(38, h * 0.24 + 8, 42, 42);
        // Title & specification text
        ctx2d.fillStyle = '#F4EBD6';
        ctx2d.font = 'bold 34px serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SHAKUHACHI', 110, h * 0.39, w - 140);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = '600 22px sans-serif';
        ctx2d.fillText('1.8 SHAKU · MADAKE BAMBOO', 110, h * 0.69, w - 140);
    }, {
        width: 512, height: 140,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.24 * S, 0.052 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // ---- 2. Twin Sculpted Lacquer Cradles & Stretcher ----
    const makeCradleGeo = (rShaft) => {
        const rNotch = rShaft + 0.004 * S;
        const notchCenterY = L.cradleH - 0.004 * S;
        const baseHalfZ = 0.088 * S;
        const midHalfZ = 0.044 * S;
        const topHalfZ = rNotch + 0.022 * S;
        const pts = [
            [-baseHalfZ, 0],
            [baseHalfZ, 0],
            [midHalfZ, L.cradleH * 0.44],
            [topHalfZ, L.cradleH],
            [rNotch, L.cradleH]
        ];
        for (let i = 1; i <= 7; i++) {
            const a = -Math.PI * (i / 8);
            pts.push([Math.cos(a) * rNotch, notchCenterY + Math.sin(a) * rNotch]);
        }
        pts.push([-rNotch, L.cradleH], [-topHalfZ, L.cradleH], [-midHalfZ, L.cradleH * 0.44]);
        return makeBeveledExtrude(pts, 0.028 * S, 0.005 * S, { axis: 'x', bevelSegments: 2, cornerRadius: 0.004 * S });
    };

    const cradleBaseY = L.plinthTopY - 0.014 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const cx = sgn * L.cradleX;
        const rHere = evalCulmRadius(cx);
        const cradleGeo = makeCradleGeo(rHere);
        const cradle = markNamedPart(makeMesh(`stand_cradle_${tag}`, cradleGeo, matStand));
        cradle.position.set(cx, cradleBaseY, 0);
        animGroup.add(cradle);
        cradleGeo.dispose();

        // Velvet cradle cushion lining inside the U-notch
        const padGeo = new THREE.TorusGeometry(rHere + 0.003 * S, 0.0055 * S, 8, 14, Math.PI);
        const pad = makeMesh(`stand_cradle_pad_${tag}`, padGeo, matVelvet);
        pad.rotation.set(0, Math.PI * 0.5, Math.PI);
        pad.position.set(cx, L.fluteY, 0);
        animGroup.add(pad);
        padGeo.dispose();
    }

    const stretcher = markNamedPart(makeMesh(
        'stand_stretcher',
        makeRoundedBox(L.cradleX * 2.0 + 0.02 * S, 0.032 * S, 0.024 * S, 0.006 * S, 2, 2.5),
        matStand
    ));
    stretcher.position.set(0, cradleBaseY + L.cradleH * 0.42, 0);
    animGroup.add(stretcher);

    const medallionGeo = makeLatheProfile([[0, -0.016 * S], [0.036 * S, -0.016 * S], [0.042 * S, 0], [0.036 * S, 0.016 * S], [0, 0.016 * S]], 16);
    const medallion = markNamedPart(makeMesh('stand_medallion', medallionGeo, matBrass));
    medallion.rotation.x = Math.PI * 0.5;
    medallion.position.set(0, cradleBaseY + L.cradleH * 0.42, 0);
    animGroup.add(medallion);
    medallionGeo.dispose();

    // ---- 3. 7-Node Hollow-Bore Bamboo Culm ----
    const nodeFracs = [0.08, 0.16, 0.28, 0.43, 0.59, 0.76, 0.91];
    const culmPts = [];
    // Recessed root bore (-Y in lathe -> -X in world)
    culmPts.push([0, -L.halfL + 0.085 * S]);
    culmPts.push([L.rRootInner, -L.halfL + 0.085 * S]);
    culmPts.push([L.rRootInner, -L.halfL + 0.008 * S]);
    culmPts.push([L.rRootOuter * 0.88, -L.halfL]);
    culmPts.push([L.rRootOuter, -L.halfL + 0.012 * S]);

    const bodySteps = 44;
    for (let i = 1; i < bodySteps; i++) {
        const u = i / bodySteps;
        const yPos = -L.halfL + u * L.culmLen;
        let rVal = evalCulmRadius(yPos);
        for (const nf of nodeFracs) {
            const du = Math.abs(u - nf);
            if (du < 0.022) {
                const ridge = Math.cos((du / 0.022) * Math.PI * 0.5);
                rVal += 0.0034 * S * ridge * ridge;
            }
        }
        culmPts.push([rVal, yPos]);
    }

    // Recessed utaguchi mouthpiece bore (+Y in lathe -> +X in world)
    culmPts.push([L.rTopOuter, L.halfL - 0.008 * S]);
    culmPts.push([L.rTopOuter * 0.86, L.halfL]);
    culmPts.push([L.rTopInner, L.halfL - 0.006 * S]);
    culmPts.push([L.rTopInner, L.halfL - 0.085 * S]);
    culmPts.push([0, L.halfL - 0.085 * S]);

    const culmGeo = makeLatheProfile(culmPts, 18);
    const culmMesh = markNamedPart(makeMesh('flute_culm_body', culmGeo, matBamboo));
    culmMesh.rotation.z = -Math.PI * 0.5;
    culmMesh.position.set(0, L.fluteY, 0);
    animGroup.add(culmMesh);
    culmGeo.dispose();

    // Crimson urushi lacquer inner bore sleeves at root & mouthpiece ends
    const rootBoreGeo = makeLatheProfile([
        [0, -L.halfL + 0.080 * S],
        [L.rRootInner - 0.0015 * S, -L.halfL + 0.080 * S],
        [L.rRootInner - 0.0015 * S, -L.halfL + 0.012 * S],
        [0, -L.halfL + 0.012 * S]
    ], 12);
    const rootBore = makeMesh('flute_bore_root', rootBoreGeo, matUrushi);
    rootBore.rotation.z = -Math.PI * 0.5;
    rootBore.position.set(0, L.fluteY, 0);
    const mouthBoreGeo = makeLatheProfile([
        [0, L.halfL - 0.080 * S],
        [L.rTopInner - 0.0015 * S, L.halfL - 0.080 * S],
        [L.rTopInner - 0.0015 * S, L.halfL - 0.010 * S],
        [0, L.halfL - 0.010 * S]
    ], 12);
    const mouthBore = makeMesh('flute_bore_mouth', mouthBoreGeo, matUrushi);
    mouthBore.rotation.z = -Math.PI * 0.5;
    mouthBore.position.set(0, L.fluteY, 0);
    animGroup.add(rootBore, mouthBore);
    rootBoreGeo.dispose();
    mouthBoreGeo.dispose();

    // Utaguchi angled blowing-edge inlay (+X mouthpiece, +Z front rim)
    const utaguchiPts = [
        [-0.014 * S, -0.009 * S],
        [0.010 * S, -0.012 * S],
        [0.010 * S, 0.012 * S],
        [-0.014 * S, 0.009 * S]
    ];
    const utaguchiGeo = makeBeveledExtrude(utaguchiPts, 0.010 * S, 0.002 * S, { axis: 'z', bevelSegments: 2 });
    const utaguchi = markNamedPart(makeMesh('flute_utaguchi_inlay', utaguchiGeo, matInlay));
    utaguchi.position.set(L.halfL - 0.011 * S, L.fluteY, L.rTopOuter * 0.78);
    utaguchi.rotation.y = 0.34;
    animGroup.add(utaguchi);
    utaguchiGeo.dispose();

    // Organic madake root nodules (ne) around the flared root bell (-X)
    const noduleGeo = makeSmoothBlob(0.0095 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 0.9, scaleY: 1.15, scaleZ: 0.9, seed: 41 });
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + (i % 2) * 0.22;
        const nx = -L.halfL + (0.042 + (i % 2) * 0.036) * S;
        const rHere = evalCulmRadius(nx) - 0.002 * S;
        const nod = makeMesh(`flute_root_nodule_${i}`, noduleGeo, matBambooDark);
        nod.position.set(nx, L.fluteY + Math.sin(ang) * rHere, Math.cos(ang) * rHere);
        nod.rotation.set(rand() * 0.4, rand() * 0.4, rand() * 0.4);
        animGroup.add(nod);
    }
    noduleGeo.dispose();

    // ---- 4. Nakatsugi Center Joint & Rattan To-Maki Bindings ----
    const jointX = -L.culmLen * 0.03;
    const rJoint = evalCulmRadius(jointX);
    const jointCollarGeo = makeLatheProfile([
        [0, -0.022 * S], [rJoint + 0.0032 * S, -0.022 * S],
        [rJoint + 0.0038 * S, 0], [rJoint + 0.0032 * S, 0.022 * S], [0, 0.022 * S]
    ], 16);
    const jointCollar = markNamedPart(makeMesh('flute_nakatsugi_collar', jointCollarGeo, matUrushi));
    jointCollar.rotation.z = -Math.PI * 0.5;
    jointCollar.position.set(jointX, L.fluteY, 0);
    animGroup.add(jointCollar);
    jointCollarGeo.dispose();

    const trimRingGeo = new THREE.TorusGeometry(rJoint + 0.0038 * S, 0.0028 * S, 8, 18);
    for (const sgn of [-1, 1]) {
        const ring = makeMesh(`flute_nakatsugi_ring_${sgn < 0 ? 'l' : 'r'}`, trimRingGeo, matBrass);
        ring.rotation.y = Math.PI * 0.5;
        ring.position.set(jointX + sgn * 0.022 * S, L.fluteY, 0);
        animGroup.add(ring);
    }
    trimRingGeo.dispose();

    // Parametric rattan binding bands (bindingCount: 1..5)
    const bindingFracs = [0.68, 0.21, 0.84, 0.36, 0.54];
    for (let b = 0; b < L.bindingCount; b++) {
        const bx = -L.halfL + bindingFracs[b] * L.culmLen;
        const rBind = evalCulmRadius(bx);
        const bindGeo = makeLatheProfile([
            [0, -0.011 * S], [rBind + 0.0026 * S, -0.011 * S],
            [rBind + 0.0032 * S, 0], [rBind + 0.0026 * S, 0.011 * S], [0, 0.011 * S]
        ], 14);
        const bindMesh = makeMesh(`flute_binding_${b}`, bindGeo, matRattan);
        bindMesh.rotation.z = -Math.PI * 0.5;
        bindMesh.position.set(bx, L.fluteY, 0);
        animGroup.add(bindMesh);
        bindGeo.dispose();
    }

    // ---- 5. 4 Front Finger Holes (+Z) + 1 Rear Thumb Hole (-Z) ----
    const holeRimGeo = new THREE.TorusGeometry(0.0105 * S, 0.0032 * S, 8, 14);
    const holeCoreGeo = makeLatheProfile([[0, -0.014 * S], [0.0095 * S, -0.014 * S], [0.0095 * S, 0.002 * S], [0, 0.002 * S]], 12);
    const frontHoleFracs = [0.24, 0.34, 0.44, 0.55];
    for (let i = 0; i < frontHoleFracs.length; i++) {
        const hx = -L.halfL + frontHoleFracs[i] * L.culmLen;
        const rHere = evalCulmRadius(hx);
        const rim = markNamedPart(makeMesh(`flute_hole_front_${i + 1}`, holeRimGeo, matBambooDark));
        rim.position.set(hx, L.fluteY, rHere - 0.001 * S);
        const core = makeMesh(`flute_hole_front_core_${i + 1}`, holeCoreGeo, matUrushi);
        core.rotation.x = Math.PI * 0.5;
        core.position.set(hx, L.fluteY, rHere - 0.002 * S);
        animGroup.add(rim, core);
    }

    // Authentic 5th thumb hole on the back (-Z) higher toward the mouthpiece
    const thumbX = -L.halfL + 0.625 * L.culmLen;
    const rThumb = evalCulmRadius(thumbX);
    const thumbRim = markNamedPart(makeMesh('flute_hole_thumb_back', holeRimGeo, matBambooDark));
    thumbRim.position.set(thumbX, L.fluteY, -(rThumb - 0.001 * S));
    const thumbCore = makeMesh('flute_hole_thumb_core', holeCoreGeo, matUrushi);
    thumbCore.rotation.x = -Math.PI * 0.5;
    thumbCore.position.set(thumbX, L.fluteY, -(rThumb - 0.002 * S));
    animGroup.add(thumbRim, thumbCore);
    holeRimGeo.dispose();
    holeCoreGeo.dispose();

    // ---- 6. Optional Skinned Silk Tassel & Resting Mouthpiece Cap ----
    if (hasSilkTassel) {
        const rTasselHost = evalCulmRadius(L.tasselX);
        const cordRingGeo = new THREE.TorusGeometry(rTasselHost + 0.004 * S, 0.0042 * S, 8, 16);
        const cordRing = makeMesh('flute_tassel_cord_wrap', cordRingGeo, matVelvet);
        cordRing.rotation.y = Math.PI * 0.5;
        cordRing.position.set(L.tasselX, L.fluteY, 0);
        animGroup.add(cordRing);
        cordRingGeo.dispose();

        const knotBeadGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
        const knotBead = makeMesh('flute_tassel_knot_bead', knotBeadGeo, matBrass);
        knotBead.position.set(L.tasselX, L.fluteY - rTasselHost - 0.006 * S, 0.008 * S);
        animGroup.add(knotBead);
        knotBeadGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot(
            'tassel_pivot', animGroup, [L.tasselX, L.fluteY - rTasselHost - 0.012 * S, 0.008 * S],
            { role: 'cloth_chain', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 25], z: [-25, 25] } }
        ));
        makeSkinnedTube(
            'flute_silk_tassel',
            [
                [0, 0, 0],
                [0.004 * S, -L.tasselLen * 0.35, 0.008 * S],
                [0.008 * S, -L.tasselLen * 0.72, 0.014 * S],
                [0.010 * S, -L.tasselLen, 0.018 * S]
            ],
            [0.005 * S, 0.011 * S, 0.015 * S, 0.013 * S],
            matVelvet,
            { boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, tubularSeg: 10, radialSeg: 10 }
        );

        // Resting brocade-and-lacquer utaguchi protective cap on the velvet tray
        const capX = L.plinthW * 0.28;
        const capZ = 0.025 * S;
        const capGeo = makeLatheProfile([
            [0, 0], [0.028 * S, 0], [0.031 * S, 0.012 * S],
            [0.030 * S, 0.072 * S], [0.022 * S, 0.080 * S], [0, 0.080 * S]
        ], 14);
        const capMesh = markNamedPart(makeMesh('flute_utaguchi_cap', capGeo, matUrushi));
        capMesh.rotation.set(0, 0.24, -Math.PI * 0.5);
        capMesh.position.set(capX, L.plinthTopY + 0.036 * S, capZ);
        const capTrimGeo = new THREE.TorusGeometry(0.0305 * S, 0.003 * S, 8, 16);
        const capTrim = makeMesh('flute_utaguchi_cap_trim', capTrimGeo, matBrass);
        capTrim.rotation.set(0, Math.PI * 0.5 + 0.24, 0);
        capTrim.position.set(capX + 0.016 * S, L.plinthTopY + 0.036 * S, capZ - 0.004 * S);
        animGroup.add(capMesh, capTrim);
        capGeo.dispose();
        capTrimGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.fluteY + L.rRootOuter + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_shakuhachi_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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