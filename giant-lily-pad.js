// Asset: giant_lily_pad | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted Victoria amazonica vinyl diorama lily pad with upturned rim, radial veins, optional lotus blossom & night glow.

export const meta = {
    id: 'giant_lily_pad',
    name: 'Giant Lily Pad',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['floating_platform', 'night_glow', 'equippable_sockets'],
    sceneTags: ['nature', 'lily_pad', 'lotus', 'pond', 'water', 'platform', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_lotus', options: ['emerald_lotus', 'autumn_copper', 'jade_moonlight'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        padRadius: { type: 'number', group: 'proportion', default: 1.35, min: 1.05, max: 1.70, step: 0.15 },
        rimHeight: { type: 'number', group: 'proportion', default: 0.14, min: 0.08, max: 0.22, step: 0.02 },
        hasLotusBlossom: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Lotus Pad', values: { colorway: 'emerald_lotus', accentColor: '', padRadius: 1.35, rimHeight: 0.14, hasLotusBlossom: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bare Pad', values: { colorway: 'emerald_lotus', accentColor: '', padRadius: 1.05, rimHeight: 0.08, hasLotusBlossom: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Autumn Pad', values: { colorway: 'autumn_copper', accentColor: '', padRadius: 1.70, rimHeight: 0.20, hasLotusBlossom: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Biolume Pad', values: { colorway: 'jade_moonlight', accentColor: '#00E5FF', padRadius: 1.45, rimHeight: 0.16, hasLotusBlossom: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Rim Platform', values: { colorway: 'autumn_copper', accentColor: '#FF9E2C', padRadius: 1.50, rimHeight: 0.18, hasLotusBlossom: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['pond_koi_lantern', 'mossy_stepping_stones', 'weeping_willow_tree', 'cozy_wooden_dock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeCurvedPatch, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_lotus', 'autumn_copper', 'jade_moonlight'], 'emerald_lotus');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const padRadius = clamp(options.padRadius, 1.05, 1.70, 1.35);
    const rimHeight = clamp(options.rimHeight, 0.08, 0.22, 0.14);
    const hasLotusBlossom = options.hasLotusBlossom !== undefined ? Boolean(options.hasLotusBlossom) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, padRadius, rimHeight, hasLotusBlossom, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_lotus: {
            pad: '#4DA649', padDark: '#2E6F3A', rim: '#78C257',
            petal: '#F79BB5', petalInner: '#FFD1DF', pod: '#E3B94B',
            water: '#4EA8C9', pondBed: '#234F5E', stone: '#76808A', glow: '#FFBE42'
        },
        autumn_copper: {
            pad: '#6E9B3D', padDark: '#475E28', rim: '#C86D3B',
            petal: '#FFF3DC', petalInner: '#FFE0B5', pod: '#D69A32',
            water: '#488FA8', pondBed: '#28454F', stone: '#7D7872', glow: '#FF9E2C'
        },
        jade_moonlight: {
            pad: '#2D8A6B', padDark: '#1A5246', rim: '#58C4A0',
            petal: '#D8C8FF', petalInner: '#F0E8FF', pod: '#6EE2F5',
            water: '#2F6E96', pondBed: '#163147', stone: '#5F6D7A', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_lotus;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPad: padRadius * S,
        padThick: 0.095 * S,
        rimH: rimHeight * S,
        rRimTube: Math.max(0.048 * S, rimHeight * 0.38 * S),
        rWater: (padRadius + 0.36) * S,
        waterH: 0.055 * S,
        padBaseY: 0.048 * S,
        padTopY: 0.048 * S + 0.095 * S,
        notchHalfAng: 0.23,
        rBaby: padRadius * 0.32 * S,
        hasLotusBlossom
    });

    const matPad = makeMat('mat_lily_pad', 'primary_surface', { color: pal.pad, roughness: 0.44, metalness: 0.03, aoMode: 'warm' });
    const matPadDark = makeMat('mat_lily_vein', 'organic_skin', { color: pal.padDark, roughness: 0.62, metalness: 0.02 });
    const matRim = makeMat('mat_lily_rim', 'secondary_trim', { color: pal.rim, roughness: 0.36, metalness: 0.04 });
    const matPetal = makeMat('mat_lotus_petal', 'cloth_accent', { color: pal.petal, roughness: 0.48, metalness: 0.02, aoMode: 'warm' });
    const matPetalInner = makeMat('mat_lotus_petal_inner', 'cloth_accent', { color: pal.petalInner, roughness: 0.42, metalness: 0.02 });
    const matPod = makeMat('mat_lotus_pod', 'wood_natural', { color: pal.pod, roughness: 0.56, metalness: 0.05 });
    const matPondBed = makeMat('mat_pond_bed', 'stone_mineral', { color: pal.pondBed, roughness: 0.86, metalness: 0.02 });
    const matStone = makeMat('mat_pond_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matWater = makeMat('mat_pond_water', 'glass_clear', {
        color: pal.water, roughness: 0.12, metalness: 0.08,
        transparent: true, opacity: 0.70, depthWrite: false
    });
    const matDew = makeMat('mat_dewdrop', 'glass_clear', {
        color: '#DDF6FF', roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.84, depthWrite: false
    });
    const matGlow = makeMat('mat_pollen_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_lotus;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lily_pad) matByName.mat_lily_pad.color.set(p.pad);
        if (matByName.mat_lily_vein) matByName.mat_lily_vein.color.set(p.padDark);
        if (matByName.mat_lily_rim) matByName.mat_lily_rim.color.set(p.rim);
        if (matByName.mat_lotus_petal) matByName.mat_lotus_petal.color.set(p.petal);
        if (matByName.mat_lotus_petal_inner) matByName.mat_lotus_petal_inner.color.set(p.petalInner);
        if (matByName.mat_lotus_pod) matByName.mat_lotus_pod.color.set(p.pod);
        if (matByName.mat_pond_bed) matByName.mat_pond_bed.color.set(p.pondBed);
        if (matByName.mat_pond_stone) matByName.mat_pond_stone.color.set(p.stone);
        if (matByName.mat_pond_water) matByName.mat_pond_water.color.set(p.water);
        if (matByName.mat_pollen_glow) {
            matByName.mat_pollen_glow.color.set(g);
            setDayEmissive(matByName.mat_pollen_glow, g, 0.24);
            setNightEmissive(matByName.mat_pollen_glow, g, 1.55);
        }
    });

    // 1. Pond Plinth & Concentric Water Ripple Base (grounded at y = 0)
    const bedProfile = [
        [0, 0],
        [L.rWater * 0.96, 0],
        [L.rWater, L.waterH * 0.45],
        [L.rWater * 0.92, L.waterH * 0.72],
        [0, L.waterH * 0.76]
    ];
    const pondBed = markNamedPart(makeMesh('pond_bed_base', makeLatheProfile(bedProfile, 30), matPondBed));
    animGroup.add(pondBed);

    const waterProfile = [
        [0, L.waterH * 0.78],
        [L.rWater * 0.45, L.waterH * 0.86],
        [L.rWater * 0.72, L.waterH * 0.96],
        [L.rWater * 0.85, L.waterH * 0.82],
        [L.rWater * 0.95, L.waterH * 1.02],
        [L.rWater * 1.01, L.waterH * 0.84],
        [L.rWater * 0.98, L.waterH * 0.62],
        [0, L.waterH * 0.62]
    ];
    const pondWater = markNamedPart(makeMesh('pond_water_surface', makeLatheProfile(waterProfile, 32), matWater, false));
    animGroup.add(pondWater);

    // 2. Main Giant Lily Pad Assembly (V-notch aligned to local +X, rotated toward front +Z)
    const padGroup = makeGroup('lily_pad_assembly');
    padGroup.rotation.y = -Math.PI * 0.5 + 0.16;
    animGroup.add(padGroup);

    const deckPts = [[L.rPad * 0.24, 0]];
    const arcSteps = 38;
    for (let i = 0; i <= arcSteps; i++) {
        const t = i / arcSteps;
        const ang = L.notchHalfAng + t * (Math.PI * 2 - L.notchHalfAng * 2);
        const scallop = 1 + 0.018 * Math.sin(ang * 10);
        deckPts.push([Math.cos(ang) * L.rPad * scallop, Math.sin(ang) * L.rPad * scallop]);
    }
    const deckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(deckPts, L.padThick, 0.022 * S, {
        axis: 'y', cornerRadius: 0.03 * S, bevelSegments: 2, smoothBevel: true
    }));
    const padDeck = markNamedPart(makeMesh('lily_pad_deck', deckGeo, matPad));
    padDeck.position.set(0, L.padBaseY + L.padThick * 0.5, 0);
    padGroup.add(padDeck);

    // Submerged petiole anchor bridging pad underside solidly into pond bed
    const stemProfile = [
        [0, 0.008 * S],
        [L.rPad * 0.26, 0.008 * S],
        [L.rPad * 0.18, L.padBaseY + 0.018 * S],
        [0, L.padBaseY + 0.022 * S]
    ];
    const stemRoot = makeMesh('pad_stem_root', makeLatheProfile(stemProfile, 16), matPadDark);
    padGroup.add(stemRoot);

    // Upturned Rolled Rim hugging perimeter around the V-notch
    const rimPts = [];
    const rimRadii = [];
    const rimSegs = 34;
    for (let i = 0; i <= rimSegs; i++) {
        const t = i / rimSegs;
        const ang = L.notchHalfAng + 0.02 + t * (Math.PI * 2 - (L.notchHalfAng + 0.02) * 2);
        const scallop = 1 + 0.016 * Math.sin(ang * 10);
        const rHere = L.rPad * scallop - L.rRimTube * 0.35;
        const waveY = Math.sin(ang * 6) * 0.012 * S;
        const endTaper = Math.sin(t * Math.PI);
        rimPts.push([
            Math.cos(ang) * rHere,
            L.padTopY + L.rimH * (0.42 + 0.52 * Math.pow(endTaper, 0.35)) + waveY,
            Math.sin(ang) * rHere
        ]);
        rimRadii.push(L.rRimTube * (0.72 + 0.34 * Math.pow(endTaper, 0.4)));
    }
    const padRim = markNamedPart(makeMesh('lily_pad_rim', makeTaperedTube(rimPts, rimRadii, 36, 10, {
        profile: 'round', capEnds: true
    }), matRim));
    padGroup.add(padRim);

    // Curled Notch Lobes flanking the V-notch opening
    const lobeGeo = makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.92, seed: 11 });
    for (const sgn of [-1, 1]) {
        const ang = sgn * (L.notchHalfAng + 0.04);
        const lobe = makeMesh(`pad_notch_lobe_${sgn > 0 ? 'l' : 'r'}`, lobeGeo, matRim);
        lobe.position.set(Math.cos(ang) * (L.rPad * 0.93), L.padTopY + L.rimH * 0.36, Math.sin(ang) * (L.rPad * 0.93));
        lobe.rotation.y = -ang;
        padGroup.add(lobe);
    }
    lobeGeo.dispose();

    // Central Navel Hub & 8 Sculpted Radial Veins
    const navelHub = markNamedPart(makeMesh('pad_navel_hub', makeSmoothBlob(0.11 * S, {
        wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.15, scaleY: 0.45, scaleZ: 1.15, seed: 23
    }), matRim));
    navelHub.position.set(-0.04 * L.rPad, L.padTopY + 0.012 * S, 0);
    padGroup.add(navelHub);

    const veinCount = 8;
    for (let v = 0; v < veinCount; v++) {
        const frac = (v + 0.5) / veinCount;
        const ang = L.notchHalfAng + 0.16 + frac * (Math.PI * 2 - (L.notchHalfAng + 0.16) * 2);
        const vPts = [];
        const vRad = [];
        for (let k = 0; k <= 4; k++) {
            const u = k / 4;
            const rr = u * L.rPad * 0.92;
            const archY = Math.sin(u * Math.PI) * 0.016 * S;
            vPts.push([
                -0.04 * L.rPad * (1 - u) + Math.cos(ang) * rr,
                L.padTopY + 0.004 * S + archY,
                Math.sin(ang) * rr
            ]);
            vRad.push((0.028 - u * 0.016) * S);
        }
        const vein = makeMesh(`pad_vein_${v + 1}`, makeTaperedTube(vPts, vRad, 10, 6, { profile: 'round', capEnds: true }), matPadDark);
        padGroup.add(vein);
    }

    // 512px Botanical Reticulated Venation & Chlorophyll Decal (notch cut out cleanly)
    const veinDecalMat = makeCanvasDecal('mat_pad_vein_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.47;
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.save();
        ctx2d.beginPath();
        ctx2d.moveTo(cx + rOuter * 0.24, cy);
        ctx2d.arc(cx, cy, rOuter, L.notchHalfAng, Math.PI * 2 - L.notchHalfAng, false);
        ctx2d.closePath();
        ctx2d.clip();

        const grad = ctx2d.createRadialGradient(cx - w * 0.03, cy, rOuter * 0.06, cx, cy, rOuter);
        grad.addColorStop(0, 'rgba(218, 245, 130, 0.36)');
        grad.addColorStop(0.55, 'rgba(68, 152, 68, 0.08)');
        grad.addColorStop(1, 'rgba(24, 72, 36, 0.34)');
        ctx2d.fillStyle = grad;
        ctx2d.fillRect(0, 0, w, h);

        ctx2d.strokeStyle = 'rgba(210, 242, 148, 0.38)';
        ctx2d.lineWidth = 3.5;
        for (let rRing = 0.28; rRing <= 0.84; rRing += 0.18) {
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rOuter * rRing, L.notchHalfAng + 0.06, Math.PI * 2 - L.notchHalfAng - 0.06);
            ctx2d.stroke();
        }
        for (let i = 0; i < 16; i++) {
            const a = L.notchHalfAng + 0.12 + (i / 15) * (Math.PI * 2 - (L.notchHalfAng + 0.12) * 2);
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.lineTo(cx + Math.cos(a) * rOuter * 0.94, cy + Math.sin(a) * rOuter * 0.94);
            ctx2d.stroke();
        }
        ctx2d.restore();
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.02, clipCircle: true });
    mountSurfaceDecal('pad_vein_decal', padDeck, veinDecalMat, [L.rPad * 1.82, L.rPad * 1.82], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: padGroup
    });

    // 3. Glossy Dewdrop Beads (High-contrast PBR specular accents)
    const dewSpecs = [
        [0.44 * L.rPad, -0.34 * L.rPad, 0.056 * S],
        [0.18 * L.rPad, 0.56 * L.rPad, 0.044 * S],
        [-0.58 * L.rPad, 0.24 * L.rPad, 0.038 * S]
    ];
    for (const [idx, [dx, dz, rDew]] of dewSpecs.entries()) {
        const dew = makeMesh(`pad_dewdrop_${idx + 1}`, makeSmoothBlob(rDew, {
            wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.18, scaleY: 0.68, scaleZ: 1.08, seed: 40 + idx
        }), matDew, false);
        dew.position.set(dx, L.padTopY + rDew * 0.46, dz);
        dew.rotation.y = (rand() - 0.5) * 1.2;
        padGroup.add(dew);
    }

    // 4. Optional Hero Asymmetric Lotus Blossom + Companion Baby Pad
    let lotusGroup = null;
    if (hasLotusBlossom) {
        lotusGroup = makeGroup('lotus_blossom_cluster');
        const lx = -0.36 * L.rPad;
        const lz = -0.28 * L.rPad;
        lotusGroup.position.set(lx, L.padTopY - 0.012 * S, lz);
        animGroup.add(lotusGroup);

        const calyxProfile = [
            [0, 0],
            [0.16 * S, 0],
            [0.24 * S, 0.08 * S],
            [0.20 * S, 0.15 * S],
            [0, 0.14 * S]
        ];
        const calyx = markNamedPart(makeMesh('lotus_calyx_base', makeLatheProfile(calyxProfile, 16), matPadDark));
        lotusGroup.add(calyx);

        const outerPetalGeo = makeCurvedPatch(0.24 * S, 0.36 * S, 0.036 * S, 0.95, 0.55, { segX: 6, segY: 6, oval: 0.85 });
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 + 0.15;
            const petal = makeMesh(`lotus_petal_outer_${i + 1}`, outerPetalGeo, matPetal);
            petal.position.set(Math.cos(a) * 0.24 * S, 0.18 * S, Math.sin(a) * 0.24 * S);
            petal.rotation.set(0, -a + Math.PI * 0.5, 0);
            petal.rotateX(-0.78 + (rand() - 0.5) * 0.08);
            lotusGroup.add(petal);
        }
        outerPetalGeo.dispose();

        const innerPetalGeo = makeCurvedPatch(0.18 * S, 0.29 * S, 0.030 * S, 1.10, 0.65, { segX: 6, segY: 6, oval: 0.85 });
        for (let i = 0; i < 6; i++) {
            const a = ((i + 0.5) / 6) * Math.PI * 2 + 0.15;
            const petal = makeMesh(`lotus_petal_inner_${i + 1}`, innerPetalGeo, matPetalInner);
            petal.position.set(Math.cos(a) * 0.15 * S, 0.23 * S, Math.sin(a) * 0.15 * S);
            petal.rotation.set(0, -a + Math.PI * 0.5, 0);
            petal.rotateX(-0.36 + (rand() - 0.5) * 0.08);
            lotusGroup.add(petal);
        }
        innerPetalGeo.dispose();

        const podProfile = [
            [0, 0.10 * S],
            [0.09 * S, 0.11 * S],
            [0.14 * S, 0.24 * S],
            [0.12 * S, 0.27 * S],
            [0, 0.28 * S]
        ];
        const seedPod = markNamedPart(makeMesh('lotus_seed_pod', makeLatheProfile(podProfile, 16), matPod));
        lotusGroup.add(seedPod);

        const stamenGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1, scaleY: 1.25, scaleZ: 1, seed: 77 });
        for (let i = 0; i < 5; i++) {
            const a = (i / 5) * Math.PI * 2;
            const orb = makeMesh(`lotus_pollen_orb_${i + 1}`, stamenGeo, matGlow, false);
            orb.position.set(Math.cos(a) * 0.095 * S, 0.30 * S, Math.sin(a) * 0.095 * S);
            lotusGroup.add(orb);
        }
        stamenGeo.dispose();

        // Companion Baby Lily Pad tucked beside front-right pond rim
        const babyX = L.rPad * 0.88;
        const babyZ = L.rPad * 0.54;
        const babyPts = [[L.rBaby * 0.25, 0]];
        for (let i = 0; i <= 18; i++) {
            const ang = 0.28 + (i / 18) * (Math.PI * 2 - 0.56);
            babyPts.push([Math.cos(ang) * L.rBaby, Math.sin(ang) * L.rBaby]);
        }
        const babyPad = markNamedPart(makeMesh('baby_lily_pad', makeBeveledExtrude(babyPts, 0.055 * S, 0.015 * S, {
            axis: 'y', cornerRadius: 0.02 * S, bevelSegments: 2, smoothBevel: true
        }), matRim));
        babyPad.position.set(babyX, L.padBaseY + 0.018 * S, babyZ);
        babyPad.rotation.y = 0.85;
        animGroup.add(babyPad);

        // Arched Pond Reed & Glowing Night Bud near rear-right edge
        const reedBaseX = L.rPad * 0.82;
        const reedBaseZ = -L.rPad * 0.62;
        const reedStem = makeMesh('pond_reed_stem', makeTaperedTube([
            [reedBaseX, 0.01 * S, reedBaseZ],
            [reedBaseX + 0.08 * S, 0.28 * S, reedBaseZ - 0.04 * S],
            [reedBaseX + 0.14 * S, 0.54 * S, reedBaseZ + 0.02 * S]
        ], [0.026 * S, 0.018 * S, 0.012 * S], 10, 6, { profile: 'round', capEnds: true }), matPadDark);
        animGroup.add(reedStem);

        const reedBud = markNamedPart(makeMesh('pond_reed_bud', makeSmoothBlob(0.055 * S, {
            wSeg: 8, hSeg: 8, amp: 0.06, scaleX: 0.85, scaleY: 1.55, scaleZ: 0.85, seed: 91
        }), matGlow, false));
        reedBud.position.set(reedBaseX + 0.14 * S, 0.58 * S, reedBaseZ + 0.02 * S);
        animGroup.add(reedBud);
    }

    // 5. Back-3/4 & Perimeter River Pebbles + Moss Tufts (4-View Detail)
    const pebbleSpecs = [
        [-L.rWater * 0.78, -L.rWater * 0.42, 0.11 * S],
        [-L.rWater * 0.66, -L.rWater * 0.56, 0.08 * S],
        [L.rWater * 0.68, -L.rWater * 0.54, 0.095 * S],
        [-L.rWater * 0.74, L.rWater * 0.46, 0.085 * S]
    ];
    for (const [idx, [px, pz, rPeb]] of pebbleSpecs.entries()) {
        const peb = makeMesh(`pond_pebble_${idx + 1}`, makeSmoothBlob(rPeb, {
            wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.28, scaleY: 0.62, scaleZ: 1.05, seed: 100 + idx
        }), matStone);
        peb.position.set(px, L.waterH * 0.62, pz);
        peb.rotation.y = (rand() - 0.5) * 3.14;
        animGroup.add(peb);
    }

    const mossGeo = makeSmoothBlob(0.09 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.3, scaleY: 0.75, scaleZ: 1.1, seed: 120 });
    for (const [idx, [mx, mz]] of [[-L.rWater * 0.72, -L.rWater * 0.48], [L.rWater * 0.62, -L.rWater * 0.58]].entries()) {
        const moss = makeMesh(`pond_moss_tuft_${idx + 1}`, mossGeo, matPadDark);
        moss.position.set(mx, L.waterH * 0.85, mz);
        moss.rotation.y = (rand() - 0.5) * 2.0;
        animGroup.add(moss);
    }
    mossGeo.dispose();

    // 6. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.padTopY, L.rPad * 0.68], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('tile_center', animGroup, [0.12 * L.rPad, L.padTopY, 0.12 * L.rPad], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.padTopY + (hasLotusBlossom ? 0.52 * S : 0.08 * S), 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(padDeck, { name: 'col_lily_pad_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (lotusGroup) {
        addAutoCollider(lotusGroup, { name: 'col_lotus_blossom', type: 'sphere', parentNode: animGroup, layer: 'foliage' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}