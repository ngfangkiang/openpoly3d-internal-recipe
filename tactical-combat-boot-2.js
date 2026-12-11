// Asset: tactical_combat_boot | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)
// Vinyl-chibi tactical combat boot with lugged sole, crisscross paracord laces, armor cap, and side utility pouch.

export const meta = {
    id: 'tactical_combat_boot',
    name: 'Tactical Combat Boot',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'equippable_gear'],
    sceneTags: ['boot', 'footwear', 'tactical', 'military', 'combat', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'spec_ops_noir', options: ['spec_ops_noir', 'desert_coyote', 'ranger_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasTacticalPouch: { type: 'boolean', group: 'structure', default: true },
        hasToeCapArmor: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spec-Ops Noir', values: { colorway: 'spec_ops_noir', accentColor: '', shaftHeight: 1.0, hasTacticalPouch: true, hasToeCapArmor: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low-Cut Recon', values: { colorway: 'desert_coyote', accentColor: '', shaftHeight: 0.80, hasTacticalPouch: false, hasToeCapArmor: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Breacher', values: { colorway: 'ranger_olive', accentColor: '', shaftHeight: 1.25, hasTacticalPouch: true, hasToeCapArmor: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night-Ops Strobe', values: { colorway: 'spec_ops_noir', accentColor: '#00E5FF', shaftHeight: 1.05, hasTacticalPouch: true, hasToeCapArmor: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Patrol', values: { colorway: 'desert_coyote', accentColor: '#FF9E2C', shaftHeight: 0.90, hasTacticalPouch: false, hasToeCapArmor: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_field_pack', 'combat_kevlar_helmet', 'tactical_utility_belt', 'military_ration_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLoftSurface, makeTaperedTube,
        makeLatheProfile, makeCurvedPatch, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['spec_ops_noir', 'desert_coyote', 'ranger_olive'], 'spec_ops_noir');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftHeight = clamp(options.shaftHeight, 0.80, 1.25, 1.0);
    const hasTacticalPouch = options.hasTacticalPouch !== undefined ? Boolean(options.hasTacticalPouch) : true;
    const hasToeCapArmor = options.hasToeCapArmor !== undefined ? Boolean(options.hasToeCapArmor) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, shaftHeight, hasTacticalPouch, hasToeCapArmor, nightMode, scale: S });

    const PALETTES = {
        spec_ops_noir: { leather: '#343A44', cordura: '#4A525E', rubber: '#232830', metal: '#98A4B3', lace: '#5B6472', beacon: '#00E5FF', patchBg: '#272C34' },
        desert_coyote: { leather: '#B38B59', cordura: '#C9A776', rubber: '#5B4631', metal: '#C69A4B', lace: '#8E6D43', beacon: '#FF9E2C', patchBg: '#6B5135' },
        ranger_olive: { leather: '#4B5B44', cordura: '#617456', rubber: '#2D342B', metal: '#B4A270', lace: '#3D4838', beacon: '#FF9E2C', patchBg: '#364231' }
    };
    const pal = PALETTES[colorway] || PALETTES.spec_ops_noir;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        S,
        soleH: 0.044 * S,
        lugH: 0.014 * S,
        heelZ: -0.140 * S,
        toeZ: 0.192 * S,
        footHalfW: 0.072 * S,
        vampH: 0.086 * S,
        shaftZ: -0.056 * S,
        shaftRx: 0.062 * S,
        shaftRz: 0.070 * S,
        shaftBaseY: 0.068 * S,
        shaftTopY: (0.118 + 0.210 * shaftHeight) * S,
        rLace: 0.0055 * S,
        rEyelet: 0.0095 * S,
        rRivet: 0.0065 * S
    });

    const matLeather = makeMat('mat_boot_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
    });
    const matCordura = makeMat('mat_boot_cordura', 'cloth_accent', {
        color: pal.cordura, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRubber = makeMat('mat_boot_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber', weathering: 'subtle'
    });
    const matMetal = makeMat('mat_boot_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLace = makeMat('mat_boot_lace', 'secondary_trim', {
        color: pal.lace, roughness: 0.82, metalness: 0.02, microKind: 'cloth'
    });
    const matBeacon = makeMat('mat_boot_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.10,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.20,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matTonguePatch = makeCanvasDecal('mat_boot_tongue_patch', (ctx, w, h) => {
        ctx.fillStyle = pal.patchBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = beaconHex;
        ctx.fillRect(28, 30, w - 56, 14);
        ctx.fillStyle = '#EEF2F7';
        ctx.font = 'bold 46px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TAC-07', w * 0.5, h * 0.50, w - 48);
        ctx.fillStyle = pal.metal;
        ctx.font = 'bold 24px monospace';
        ctx.fillText('ALL-TERRAIN', w * 0.5, h * 0.78, w - 48);
    }, { width: 256, height: 192, roughness: 0.76, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.spec_ops_noir;
        const b = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_boot_leather) matByName.mat_boot_leather.color.set(p.leather);
        if (matByName.mat_boot_cordura) matByName.mat_boot_cordura.color.set(p.cordura);
        if (matByName.mat_boot_rubber) matByName.mat_boot_rubber.color.set(p.rubber);
        if (matByName.mat_boot_metal) matByName.mat_boot_metal.color.set(p.metal);
        if (matByName.mat_boot_lace) matByName.mat_boot_lace.color.set(p.lace);
        if (matByName.mat_boot_beacon) {
            matByName.mat_boot_beacon.color.set(b);
            setDayEmissive(matByName.mat_boot_beacon, b, 0.20);
            setNightEmissive(matByName.mat_boot_beacon, b, 1.45);
        }
    });

    const makeSuperEllipse = (n, rx, ry, flatBottom = false, power = 2.6) => {
        const pts = [];
        for (let i = 0; i < n; i++) {
            const a = (i / n) * Math.PI * 2;
            const ca = Math.cos(a), sa = Math.sin(a);
            const px = Math.sign(ca) * Math.pow(Math.abs(ca), 2 / power) * rx;
            let py = Math.sign(sa) * Math.pow(Math.abs(sa), 2 / power) * ry;
            if (flatBottom && py < -ry * 0.45) py = -ry * 0.45;
            pts.push([px, py]);
        }
        return pts;
    };

    const soleProfile = makeSuperEllipse(14, 1.0, 1.0, false, 3.2);
    const solePath = [
        [0, L.lugH + L.soleH * 0.42, L.heelZ],
        [0, L.lugH + L.soleH * 0.42, -0.055 * S],
        [0, L.lugH + L.soleH * 0.44, 0.030 * S],
        [0, L.lugH + L.soleH * 0.48, 0.125 * S],
        [0, L.lugH + L.soleH * 0.62, L.toeZ]
    ];
    const soleStations = [
        { t: 0.00, profile: soleProfile, scaleX: L.footHalfW * 0.72, scaleY: L.soleH * 0.44 },
        { t: 0.16, profile: soleProfile, scaleX: L.footHalfW * 0.96, scaleY: L.soleH * 0.50 },
        { t: 0.44, profile: soleProfile, scaleX: L.footHalfW * 0.86, scaleY: L.soleH * 0.46 },
        { t: 0.76, profile: soleProfile, scaleX: L.footHalfW * 1.04, scaleY: L.soleH * 0.48 },
        { t: 0.94, profile: soleProfile, scaleX: L.footHalfW * 0.86, scaleY: L.soleH * 0.42 },
        { t: 1.00, profile: soleProfile, scaleX: L.footHalfW * 0.48, scaleY: L.soleH * 0.30 }
    ];
    const soleGeo = bakeConvexEdgeHighlight(makeLoftSurface(solePath, soleStations, {
        tubularSeg: 20, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    }));
    animGroup.add(markNamedPart(makeMesh('boot_midsole_platform', soleGeo, matRubber)));
    soleGeo.dispose();

    const heelBlock = makeMesh('boot_heel_block', bakeConvexEdgeHighlight(makeRoundedBox(
        L.footHalfW * 1.98, L.soleH * 0.78, 0.112 * S, 0.012 * S, 2, 2.6
    )), matRubber);
    heelBlock.position.set(0, L.lugH + L.soleH * 0.28, -0.088 * S);
    animGroup.add(markNamedPart(heelBlock));

    const lugSpecs = [
        { z: -0.120, w: 0.104, d: 0.026, y: 0.009 },
        { z: -0.082, w: 0.118, d: 0.026, y: 0.009 },
        { z: -0.044, w: 0.110, d: 0.024, y: 0.009 },
        { z: 0.032, w: 0.112, d: 0.024, y: 0.010 },
        { z: 0.068, w: 0.126, d: 0.026, y: 0.010 },
        { z: 0.106, w: 0.128, d: 0.026, y: 0.011 },
        { z: 0.144, w: 0.112, d: 0.024, y: 0.014 },
        { z: 0.172, w: 0.078, d: 0.020, y: 0.019 }
    ];
    for (const [idx, lg] of lugSpecs.entries()) {
        const lugMesh = makeMesh(`boot_tread_lug_${idx + 1}`, makeRoundedBox(
            lg.w * S, 0.020 * S, lg.d * S, 0.005 * S, 1, 2.6
        ), matRubber);
        lugMesh.position.set(0, lg.y * S, lg.z * S);
        animGroup.add(lugMesh);
    }

    const weltPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const zNorm = Math.cos(a);
        const zPos = zNorm >= 0 ? zNorm * (L.toeZ - 0.006 * S) : zNorm * (-L.heelZ - 0.004 * S);
        const wFactor = zNorm > 0.2 ? 1.02 : (zNorm > -0.25 ? 0.90 : 0.96);
        const xPos = Math.sin(a) * L.footHalfW * wFactor;
        const yPos = L.lugH + L.soleH * 0.86 + Math.max(0, zNorm - 0.55) * 0.024 * S;
        weltPts.push([xPos, yPos, zPos]);
    }
    const weltGeo = makeTaperedTube(weltPts, 0.010 * S, 24, 8, { closed: true, profile: 'd_trim' });
    animGroup.add(markNamedPart(makeMesh('boot_sole_welt_rand', weltGeo, matRubber)));
    weltGeo.dispose();

    const vampProfile = makeSuperEllipse(16, 1.0, 1.0, true, 2.5);
    const vampPath = [
        [0, L.lugH + L.soleH + 0.044 * S, L.heelZ + 0.014 * S],
        [0, L.lugH + L.soleH + 0.048 * S, -0.052 * S],
        [0, L.lugH + L.soleH + 0.046 * S, 0.036 * S],
        [0, L.lugH + L.soleH + 0.034 * S, 0.118 * S],
        [0, L.lugH + L.soleH + 0.028 * S, L.toeZ - 0.012 * S]
    ];
    const vampStations = [
        { t: 0.00, profile: vampProfile, scaleX: L.footHalfW * 0.68, scaleY: L.vampH * 0.52 },
        { t: 0.18, profile: vampProfile, scaleX: L.footHalfW * 0.92, scaleY: L.vampH * 0.68 },
        { t: 0.48, profile: vampProfile, scaleX: L.footHalfW * 0.88, scaleY: L.vampH * 0.70 },
        { t: 0.78, profile: vampProfile, scaleX: L.footHalfW * 0.96, scaleY: L.vampH * 0.56 },
        { t: 0.94, profile: vampProfile, scaleX: L.footHalfW * 0.78, scaleY: L.vampH * 0.40 },
        { t: 1.00, profile: vampProfile, scaleX: L.footHalfW * 0.36, scaleY: L.vampH * 0.22 }
    ];
    const vampGeo = makeLoftSurface(vampPath, vampStations, {
        tubularSeg: 20, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    animGroup.add(markNamedPart(makeMesh('boot_vamp_upper', vampGeo, matLeather)));
    vampGeo.dispose();

    const shaftProfile = makeSuperEllipse(16, 1.0, 1.0, false, 2.4);
    const shaftPath = [
        [0, L.shaftBaseY, L.shaftZ + 0.008 * S],
        [0, L.shaftBaseY + (L.shaftTopY - L.shaftBaseY) * 0.38, L.shaftZ],
        [0, L.shaftBaseY + (L.shaftTopY - L.shaftBaseY) * 0.74, L.shaftZ - 0.005 * S],
        [0, L.shaftTopY, L.shaftZ - 0.006 * S]
    ];
    const shaftStations = [
        { t: 0.00, profile: shaftProfile, scaleX: L.shaftRx * 1.04, scaleY: L.shaftRz * 1.12 },
        { t: 0.36, profile: shaftProfile, scaleX: L.shaftRx * 0.95, scaleY: L.shaftRz * 1.00 },
        { t: 0.72, profile: shaftProfile, scaleX: L.shaftRx * 0.98, scaleY: L.shaftRz * 1.02 },
        { t: 1.00, profile: shaftProfile, scaleX: L.shaftRx * 1.05, scaleY: L.shaftRz * 1.08 }
    ];
    const shaftGeo = makeLoftSurface(shaftPath, shaftStations, {
        tubularSeg: 14, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    animGroup.add(markNamedPart(makeMesh('boot_ankle_shaft', shaftGeo, matLeather)));
    shaftGeo.dispose();

    const collarPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const dip = Math.cos(a) < 0 ? Math.cos(a) * 0.012 * S : 0;
        collarPts.push([
            Math.sin(a) * L.shaftRx * 1.06,
            L.shaftTopY + 0.004 * S + dip,
            L.shaftZ - 0.006 * S + Math.cos(a) * L.shaftRz * 1.08
        ]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.016 * S, 24, 10, { closed: true });
    animGroup.add(markNamedPart(makeMesh('boot_padded_collar', collarGeo, matCordura)));
    collarGeo.dispose();

    const linerGeo = makeLatheProfile([
        [0, L.shaftTopY - 0.042 * S],
        [L.shaftRx * 0.72, L.shaftTopY - 0.042 * S],
        [L.shaftRx * 0.84, L.shaftTopY + 0.006 * S],
        [L.shaftRx * 0.66, L.shaftTopY + 0.006 * S],
        [L.shaftRx * 0.58, L.shaftTopY - 0.032 * S],
        [0, L.shaftTopY - 0.032 * S]
    ], 14, [1.0, 1.0, 1.08]);
    const linerMesh = makeMesh('boot_interior_liner', linerGeo, matRubber);
    linerMesh.position.set(0, 0, L.shaftZ - 0.006 * S);
    animGroup.add(linerMesh);
    linerGeo.dispose();

    const tongueH = (L.shaftTopY - L.shaftBaseY) * 0.88 + 0.022 * S;
    const tongueMesh = makeMesh('boot_gusseted_tongue', makeCurvedPatch(
        0.072 * S, tongueH, 0.014 * S, 0.018 * S, 0.012 * S, { segX: 8, segY: 8 }
    ), matCordura);
    tongueMesh.position.set(0, L.shaftBaseY + tongueH * 0.56, L.shaftZ + L.shaftRz * 1.04);
    tongueMesh.rotation.x = -0.14;
    animGroup.add(markNamedPart(tongueMesh));

    mountSurfaceDecal('boot_tongue_decal', tongueMesh, matTonguePatch, [0.044 * S, 0.032 * S], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, tongueH * 0.28], conformToSurface: 'auto'
    });

    const eyeStartY = L.shaftBaseY + 0.040 * S;
    const eyeSpanY = L.shaftTopY - eyeStartY - 0.022 * S;
    const lacePairs = 5;
    for (const [sIdx, sgn] of [-1, 1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stayH = eyeSpanY + 0.034 * S;
        const stayMesh = makeMesh(`boot_eyestay_${tag}`, makeRoundedBox(
            0.022 * S, stayH, 0.026 * S, 0.006 * S, 2, 2.4
        ), matLeather);
        stayMesh.position.set(sgn * 0.038 * S, eyeStartY + eyeSpanY * 0.48, L.shaftZ + L.shaftRz * 0.96);
        stayMesh.rotation.y = sgn * 0.34;
        stayMesh.rotation.x = -0.10;
        animGroup.add(markNamedPart(stayMesh));

        const panelH = (L.shaftTopY - L.shaftBaseY) * 0.56;
        const sidePanel = makeMesh(`boot_cordura_panel_${tag}`, makeRoundedBox(
            0.016 * S, panelH, 0.088 * S, 0.006 * S, 2, 2.4
        ), matCordura);
        sidePanel.position.set(sgn * (L.shaftRx * 0.94), L.shaftBaseY + panelH * 0.62, L.shaftZ - 0.004 * S);
        animGroup.add(sidePanel);

        for (let k = 0; k < lacePairs; k++) {
            const frac = k / (lacePairs - 1);
            const ey = eyeStartY + frac * eyeSpanY;
            const ez = L.shaftZ + L.shaftRz * 1.08 + (1 - frac) * 0.018 * S;
            const ex = sgn * (0.037 * S + (1 - frac) * 0.004 * S);
            const eyelet = makeMesh(`boot_eyelet_${tag}_${k + 1}`, makeRoundedBox(
                L.rEyelet * 1.6, L.rEyelet * 1.35, L.rEyelet * 1.5, 0.003 * S, 1, 2.5
            ), matMetal);
            eyelet.position.set(ex, ey, ez);
            animGroup.add(eyelet);
        }

        if (sIdx === 0) {
            for (let v = 0; v < 2; v++) {
                const vent = makeMesh(`boot_arch_vent_${v + 1}`, makeLatheProfile([
                    [0, 0], [0.009 * S, 0], [0.009 * S, 0.008 * S], [0.005 * S, 0.008 * S], [0.005 * S, 0.002 * S], [0, 0.002 * S]
                ], 10), matMetal);
                vent.rotation.z = Math.PI * 0.5;
                vent.position.set(-(L.footHalfW * 0.88), L.lugH + L.soleH + 0.026 * S, (-0.010 + v * 0.030) * S);
                animGroup.add(vent);
            }
        }
    }

    for (let k = 0; k < lacePairs - 1; k++) {
        const f0 = k / (lacePairs - 1);
        const f1 = (k + 1) / (lacePairs - 1);
        const y0 = eyeStartY + f0 * eyeSpanY;
        const y1 = eyeStartY + f1 * eyeSpanY;
        const z0 = L.shaftZ + L.shaftRz * 1.14 + (1 - f0) * 0.018 * S;
        const z1 = L.shaftZ + L.shaftRz * 1.14 + (1 - f1) * 0.018 * S;
        const x0 = 0.036 * S + (1 - f0) * 0.004 * S;
        const x1 = 0.036 * S + (1 - f1) * 0.004 * S;
        const xm = 0;
        const ym = (y0 + y1) * 0.5;
        const zm = (z0 + z1) * 0.5 + 0.007 * S;

        const geoA = makeTaperedTube([[-x0, y0, z0], [xm, ym, zm], [x1, y1, z1]], L.rLace, 8, 6);
        const geoB = makeTaperedTube([[x0, y0, z0], [xm, ym, zm + 0.005 * S], [-x1, y1, z1]], L.rLace, 8, 6);
        animGroup.add(makeMesh(`boot_lace_cross_a_${k + 1}`, geoA, matLace));
        animGroup.add(makeMesh(`boot_lace_cross_b_${k + 1}`, geoB, matLace));
        geoA.dispose();
        geoB.dispose();
    }

    const knotY = eyeStartY + eyeSpanY + 0.004 * S;
    const knotZ = L.shaftZ + L.shaftRz * 1.16;
    const knotCore = makeMesh('boot_lace_knot', makeRoundedBox(0.022 * S, 0.016 * S, 0.016 * S, 0.005 * S, 1, 2.5), matLace);
    knotCore.position.set(0, knotY, knotZ);
    animGroup.add(knotCore);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const loopGeo = makeTaperedTube([
            [0, knotY, knotZ],
            [sgn * 0.026 * S, knotY + 0.008 * S, knotZ + 0.012 * S],
            [sgn * 0.034 * S, knotY - 0.010 * S, knotZ + 0.006 * S],
            [sgn * 0.012 * S, knotY - 0.006 * S, knotZ - 0.002 * S]
        ], L.rLace * 0.9, 10, 6);
        animGroup.add(makeMesh(`boot_lace_bow_${tag}`, loopGeo, matLace));
        loopGeo.dispose();
    }

    const heelCounter = makeMesh('boot_heel_counter', makeCurvedPatch(
        L.footHalfW * 1.66, 0.072 * S, 0.012 * S, 0.040 * S, 0.006 * S, { segX: 10, segY: 6 }
    ), matRubber);
    heelCounter.position.set(0, L.lugH + L.soleH + 0.034 * S, L.heelZ + 0.014 * S);
    heelCounter.rotation.y = Math.PI;
    animGroup.add(markNamedPart(heelCounter));

    const spineH = L.shaftTopY - (L.lugH + L.soleH + 0.056 * S);
    const rearSpine = makeMesh('boot_rear_webbing_spine', makeRoundedBox(
        0.028 * S, spineH, 0.014 * S, 0.004 * S, 1, 2.4
    ), matCordura);
    rearSpine.position.set(0, L.lugH + L.soleH + 0.056 * S + spineH * 0.5, L.shaftZ - L.shaftRz * 1.04);
    animGroup.add(markNamedPart(rearSpine));

    const pullLoopGeo = makeTaperedTube([
        [0, L.shaftTopY - 0.014 * S, L.shaftZ - L.shaftRz * 1.04],
        [0, L.shaftTopY + 0.022 * S, L.shaftZ - L.shaftRz * 1.24],
        [0, L.shaftTopY + 0.034 * S, L.shaftZ - L.shaftRz * 1.12],
        [0, L.shaftTopY + 0.010 * S, L.shaftZ - L.shaftRz * 0.94]
    ], 0.008 * S, 12, 6, { profile: 'strap', aspect: 1.8 });
    animGroup.add(markNamedPart(makeMesh('boot_heel_pull_loop', pullLoopGeo, matLace)));
    pullLoopGeo.dispose();

    const beaconBezel = makeMesh('boot_ir_strobe_bezel', makeRoundedBox(
        0.024 * S, 0.016 * S, 0.010 * S, 0.003 * S, 1, 2.5
    ), matMetal);
    beaconBezel.position.set(0, L.shaftTopY - 0.026 * S, L.shaftZ - L.shaftRz * 1.12);
    const beaconPip = makeMesh('boot_ir_strobe_pip', makeRoundedBox(
        0.014 * S, 0.008 * S, 0.006 * S, 0.002 * S, 1, 2.5
    ), matBeacon, false);
    beaconPip.position.set(0, L.shaftTopY - 0.026 * S, L.shaftZ - L.shaftRz * 1.17);
    animGroup.add(markNamedPart(beaconBezel), beaconPip);

    if (hasToeCapArmor) {
        const toeGuard = makeMesh('boot_steel_toe_cap', bakeConvexEdgeHighlight(makeCurvedPatch(
            L.footHalfW * 1.62, 0.058 * S, 0.012 * S, 0.042 * S, 0.024 * S, { segX: 10, segY: 6 }
        )), matRubber);
        toeGuard.position.set(0, L.lugH + L.soleH + 0.032 * S, L.toeZ - 0.020 * S);
        toeGuard.rotation.x = -0.28;
        animGroup.add(markNamedPart(toeGuard));

        for (const [rIdx, rxOff] of [-0.042, 0, 0.042].entries()) {
            const riv = makeMesh(`boot_toe_rivet_${rIdx + 1}`, new THREE.SphereGeometry(L.rRivet, 8, 6), matMetal);
            riv.position.set(rxOff * S, L.lugH + L.soleH + 0.048 * S, L.toeZ - 0.054 * S - Math.abs(rxOff) * 0.25 * S);
            animGroup.add(riv);
        }

        const cuffStrapY = L.shaftTopY - 0.044 * S;
        const strapPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            strapPts.push([
                Math.sin(a) * L.shaftRx * 1.12,
                cuffStrapY,
                L.shaftZ - 0.004 * S + Math.cos(a) * L.shaftRz * 1.14
            ]);
        }
        const strapGeo = makeTaperedTube(strapPts, 0.012 * S, 20, 6, { closed: true, profile: 'strap', aspect: 2.2 });
        animGroup.add(markNamedPart(makeMesh('boot_ankle_lock_strap', strapGeo, matLeather)));
        strapGeo.dispose();

        const buckleBody = makeMesh('boot_ankle_cobra_buckle', bakeConvexEdgeHighlight(makeRoundedBox(
            0.018 * S, 0.036 * S, 0.044 * S, 0.005 * S, 2, 2.5
        )), matMetal);
        buckleBody.position.set(L.shaftRx * 1.18, cuffStrapY, L.shaftZ + 0.010 * S);
        const buckleClip = makeMesh('boot_ankle_buckle_clip', makeRoundedBox(
            0.010 * S, 0.018 * S, 0.016 * S, 0.003 * S, 1, 2.5
        ), matBeacon, false);
        buckleClip.position.set(L.shaftRx * 1.26, cuffStrapY, L.shaftZ + 0.010 * S);
        animGroup.add(markNamedPart(buckleBody), buckleClip);
    }

    if (hasTacticalPouch) {
        const pouchY = L.shaftBaseY + (L.shaftTopY - L.shaftBaseY) * 0.44;
        const pouchX = L.shaftRx * 1.12;
        const pouchZ = L.shaftZ - 0.008 * S;
        const tiltRad = (rand() - 0.5) * 0.06;

        const pouchBody = makeMesh('boot_side_utility_pouch', makeRoundedBox(
            0.036 * S, 0.092 * S, 0.066 * S, 0.010 * S, 2, 2.5
        ), matCordura);
        pouchBody.position.set(pouchX, pouchY, pouchZ);
        pouchBody.rotation.x = tiltRad;
        animGroup.add(markNamedPart(pouchBody));

        const pouchFlap = makeMesh('boot_pouch_flap_lid', makeRoundedBox(
            0.042 * S, 0.034 * S, 0.072 * S, 0.008 * S, 2, 2.5
        ), matLeather);
        pouchFlap.position.set(pouchX + 0.004 * S, pouchY + 0.034 * S, pouchZ);
        pouchFlap.rotation.x = tiltRad;
        animGroup.add(pouchFlap);

        const pouchSnap = makeMesh('boot_pouch_snap_stud', new THREE.SphereGeometry(L.rRivet * 1.25, 8, 6), matMetal);
        pouchSnap.position.set(pouchX + 0.025 * S, pouchY + 0.024 * S, pouchZ);
        animGroup.add(pouchSnap);

        for (const [mIdx, mz] of [-0.018, 0.018].entries()) {
            const molle = makeMesh(`boot_pouch_molle_loop_${mIdx + 1}`, makeRoundedBox(
                0.010 * S, 0.056 * S, 0.014 * S, 0.003 * S, 1, 2.5
            ), matLace);
            molle.position.set(pouchX + 0.020 * S, pouchY - 0.012 * S, pouchZ + mz * S);
            animGroup.add(molle);
        }
    }

    addSocket('pickup_center', animGroup, [0, L.shaftTopY * 0.45, 0.01 * S], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_boot_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}