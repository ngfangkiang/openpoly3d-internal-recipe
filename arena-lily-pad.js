// Asset: arena_lily_pad | Pack: swamp_marsh | OpenPoly3D V1.0 Recipe
// Giant Victoria-style playable arena lily pad with upturned rim, radial veins, driftwood notch bridge, lotus blooms & reed lanterns.
export const meta = {
    id: 'arena_lily_pad',
    name: 'Arena Lily Pad',
    pack: 'swamp_marsh',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_platform', 'boss_arena', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['lily_pad', 'arena', 'pond', 'swamp', 'lotus', 'platform', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 32, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_pond', options: ['emerald_pond', 'autumn_amber', 'moonlit_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        padRadius: { type: 'number', group: 'proportion', default: 2.6, min: 2.0, max: 3.2, step: 0.2 },
        hasLotusAndLanterns: { type: 'boolean', group: 'structure', default: true },
        hasSteppingPads: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Pond Arena', values: { colorway: 'emerald_pond', accentColor: '', padRadius: 2.6, hasLotusAndLanterns: true, hasSteppingPads: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bare Pad', values: { colorway: 'emerald_pond', accentColor: '', padRadius: 2.0, hasLotusAndLanterns: false, hasSteppingPads: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Autumn Basin', values: { colorway: 'autumn_amber', accentColor: '', padRadius: 3.2, hasLotusAndLanterns: true, hasSteppingPads: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Firefly Arena', values: { colorway: 'moonlit_jade', accentColor: '#00E5FF', padRadius: 2.6, hasLotusAndLanterns: true, hasSteppingPads: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stepping Stone Ring', values: { colorway: 'autumn_amber', accentColor: '#FF9E2C', padRadius: 2.8, hasLotusAndLanterns: false, hasSteppingPads: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['giant_pond_frog_boss', 'mossy_stone_pillar', 'swamp_lantern_post', 'floating_lotus_pickup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_pond', 'autumn_amber', 'moonlit_jade'], 'emerald_pond');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const padRadius = clamp(options.padRadius, 2.0, 3.2, 2.6);
    const hasLotusAndLanterns = options.hasLotusAndLanterns !== undefined ? Boolean(options.hasLotusAndLanterns) : true;
    const hasSteppingPads = options.hasSteppingPads !== undefined ? Boolean(options.hasSteppingPads) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, padRadius, hasLotusAndLanterns, hasSteppingPads, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_pond: { leaf: '#3D9646', rim: '#2A7034', vein: '#78C257', water: '#247B8C', petal: '#F2789F', stone: '#6F7B78', wood: '#8B5E3C', glow: '#FFBE42' },
        autumn_amber: { leaf: '#6E8F3A', rim: '#8C4E28', vein: '#BFA04A', water: '#2B6870', petal: '#F49B54', stone: '#78726A', wood: '#6E4726', glow: '#FF9E2C' },
        moonlit_jade: { leaf: '#26786A', rim: '#1B524E', vein: '#56B8A2', water: '#1A4E6E', petal: '#C98BF2', stone: '#586472', wood: '#5A4434', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_pond;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rPad = padRadius * S;
    const rPond = (padRadius + (hasSteppingPads ? 1.08 : 0.48)) * S;
    const waterH = 0.16 * S;
    const padThick = 0.15 * S;
    const deckBaseY = waterH + 0.08 * S;
    const deckTopY = deckBaseY + padThick;
    const hubH = 0.065 * S;
    const L = strictLayout({
        S,
        rPad,
        rPond,
        waterH,
        padThick,
        deckBaseY,
        deckTopY,
        rHub: rPad * 0.24,
        hubH,
        hubTopY: deckTopY + hubH,
        rRimTube: 0.095 * S,
        rimLiftY: 0.13 * S,
        rStalk: rPad * 0.17,
        notchHalfRad: 0.24,
        hasLotusAndLanterns: hasLotusAndLanterns ? 1 : 0,
        hasSteppingPads: hasSteppingPads ? 1 : 0
    });

    const matLeaf = makeMat('mat_pad_leaf', 'primary_surface', {
        color: pal.leaf, roughness: 0.72, metalness: 0.02, aoMode: 'warm', aoBottom: 0.72
    });
    const matRim = makeMat('mat_pad_rim', 'secondary_trim', {
        color: pal.rim, roughness: 0.66, metalness: 0.03, aoMode: 'warm'
    });
    const matVein = makeMat('mat_pad_vein', 'secondary_trim', {
        color: pal.vein, roughness: 0.58, metalness: 0.02
    });
    const matWater = makeMat('mat_pond_water', 'glass_clear', {
        color: pal.water, roughness: 0.14, metalness: 0.14, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.12
    });
    const matFoam = makeMat('mat_water_ripple', 'secondary_trim', {
        color: '#BCEBF2', roughness: 0.36, metalness: 0.04
    });
    const matWood = makeMat('mat_bridge_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.78, metalness: 0.02, microKind: 'bark'
    });
    const matStone = makeMat('mat_pond_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02
    });
    const matMoss = makeMat('mat_stone_moss', 'primary_surface', {
        color: '#56A846', roughness: 0.86, metalness: 0.02
    });
    const matPetal = makeMat('mat_lotus_petal', 'cloth_accent', {
        color: pal.petal, roughness: 0.44, metalness: 0.03
    });
    const matCattail = makeMat('mat_cattail_velvet', 'organic_skin', {
        color: '#5C3824', roughness: 0.88, metalness: 0.02
    });
    const matBronze = makeMat('mat_lantern_bronze', 'metal_hardware', {
        color: '#463E36', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86
    });
    const matDew = makeMat('mat_dewdrop_glass', 'glass_clear', {
        color: '#D8F6FF', roughness: 0.09, metalness: 0.12, transparent: true, opacity: 0.78, depthWrite: false
    });
    const matGlow = makeMat('mat_emissive_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const emblemMat = makeCanvasDecal('mat_arena_emblem', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.rim;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = pal.vein;
        ctx2d.lineWidth = w * 0.028;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.39, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = w * 0.016;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.28, 0, Math.PI * 2);
        ctx2d.stroke();

        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            ctx2d.save();
            ctx2d.translate(cx, cy);
            ctx2d.rotate(ang);
            ctx2d.fillStyle = i % 2 === 0 ? '#E8C468' : pal.vein;
            ctx2d.beginPath();
            ctx2d.moveTo(0, -w * 0.35);
            ctx2d.quadraticCurveTo(w * 0.055, -w * 0.22, 0, -w * 0.11);
            ctx2d.quadraticCurveTo(-w * 0.055, -w * 0.22, 0, -w * 0.35);
            ctx2d.fill();
            ctx2d.restore();
        }

        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.065, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 512, height: 512, roughness: 0.46, metalness: 0.08, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_pond;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pad_leaf) matByName.mat_pad_leaf.color.set(p.leaf);
        if (matByName.mat_pad_rim) matByName.mat_pad_rim.color.set(p.rim);
        if (matByName.mat_pad_vein) matByName.mat_pad_vein.color.set(p.vein);
        if (matByName.mat_pond_water) matByName.mat_pond_water.color.set(p.water);
        if (matByName.mat_lotus_petal) matByName.mat_lotus_petal.color.set(p.petal);
        if (matByName.mat_pond_stone) matByName.mat_pond_stone.color.set(p.stone);
        if (matByName.mat_bridge_wood) matByName.mat_bridge_wood.color.set(p.wood);
        if (matByName.mat_emissive_glow) {
            matByName.mat_emissive_glow.color.set(g);
            setDayEmissive(matByName.mat_emissive_glow, g, 0.25);
            setNightEmissive(matByName.mat_emissive_glow, g, 1.55);
        }
    });

    // 1. Pond water plinth, concentric ripples & submerged anchor roots
    const pondGeo = makeLatheProfile([
        [0, 0],
        [L.rPond * 0.94, 0],
        [L.rPond, L.waterH * 0.42],
        [L.rPond * 0.985, L.waterH * 0.92],
        [L.rPond * 0.94, L.waterH],
        [0, L.waterH]
    ], lodSeg(32, 20));
    const pondPlinth = markNamedPart(makeMesh('pond_water_plinth', pondGeo, matWater));
    animGroup.add(pondPlinth);

    for (let ri = 0; ri < 2; ri++) {
        const rRip = L.rPad + (0.14 + ri * 0.18) * S;
        const ripPts = [];
        const ripSegs = lodSeg(30, 18);
        for (let k = 0; k < ripSegs; k++) {
            const a = (k / ripSegs) * Math.PI * 2;
            const wob = 1 + 0.025 * Math.sin(a * 5 + ri * 1.4);
            ripPts.push([Math.sin(a) * rRip * wob, L.waterH + (0.008 + ri * 0.005) * S, Math.cos(a) * rRip * wob]);
        }
        const ripGeo = makeTaperedTube(ripPts, 0.024 * S, ripSegs, 6, { closed: true, profile: 'd_trim', normalHint: [0, 1, 0] });
        animGroup.add(makeMesh(`water_ripple_ring_${ri + 1}`, ripGeo, matFoam));
    }

    const stalkGeo = makeLatheProfile([
        [0, L.waterH * 0.3],
        [L.rStalk * 1.32, L.waterH * 0.3],
        [L.rStalk * 1.05, L.waterH + 0.02 * S],
        [L.rStalk * 0.82, L.deckBaseY + 0.04 * S],
        [0, L.deckBaseY + 0.04 * S]
    ], lodSeg(16, 10));
    const stalkCore = markNamedPart(makeMesh('submerged_stalk_core', stalkGeo, matRim));
    animGroup.add(stalkCore);

    for (let k = 0; k < 5; k++) {
        const ang = (k / 5) * Math.PI * 2 + 0.35;
        const rOut = L.rPad * 0.56;
        const rootPts = [
            [Math.sin(ang) * L.rStalk * 0.55, L.deckBaseY + 0.03 * S, Math.cos(ang) * L.rStalk * 0.55],
            [Math.sin(ang + 0.08) * rOut * 0.58, L.waterH + 0.04 * S, Math.cos(ang + 0.08) * rOut * 0.58],
            [Math.sin(ang + 0.14) * rOut, L.waterH * 0.55, Math.cos(ang + 0.14) * rOut]
        ];
        const rootGeo = makeTaperedTube(rootPts, [0.095 * S, 0.068 * S, 0.042 * S], 10, 8, { capEnds: true });
        animGroup.add(makeMesh(`submerged_root_${k + 1}`, rootGeo, matRim));
    }

    // 2. Hero scalloped arena lily pad deck with front (+Z) V-notch
    const padPts = [];
    const padSteps = lodSeg(42, 28);
    const startAng = L.notchHalfRad;
    const endAng = Math.PI * 2 - L.notchHalfRad;
    padPts.push([0, L.rHub * 0.52]);
    for (let i = 0; i <= padSteps; i++) {
        const a = startAng + (i / padSteps) * (endAng - startAng);
        const scallop = 1 + 0.028 * Math.sin(a * 9) + 0.012 * Math.cos(a * 4);
        const rx = Math.sin(a) * L.rPad * scallop;
        const rz = Math.cos(a) * L.rPad * scallop;
        padPts.push([rx, -rz]);
    }
    const padGeo = makeBeveledExtrude(padPts, L.padThick, 0.032 * S, { axis: 'y', cornerRadius: 0.04 * S, bevelSegments: 2 });
    padGeo.computeBoundingBox();
    const padMinY = padGeo.boundingBox ? padGeo.boundingBox.min.y : 0;
    const padDeck = markNamedPart(makeMesh('arena_pad_deck', padGeo, matLeaf));
    padDeck.position.set(0, L.deckBaseY - padMinY, 0);
    animGroup.add(padDeck);

    // 3. Upturned Victoria-style rolled arena rim wall along the outer perimeter
    const rimPts = [];
    const rimRadii = [];
    const rimSteps = lodSeg(38, 24);
    for (let i = 0; i <= rimSteps; i++) {
        const u = i / rimSteps;
        const a = startAng + u * (endAng - startAng);
        const scallop = 1 + 0.028 * Math.sin(a * 9) + 0.012 * Math.cos(a * 4);
        const rEdge = L.rPad * scallop - L.rRimTube * 0.55;
        const endTaper = Math.sin(u * Math.PI);
        const waveY = L.deckTopY + L.rimLiftY * (0.45 + 0.55 * Math.pow(endTaper, 0.35)) + 0.022 * S * Math.sin(a * 7);
        rimPts.push([Math.sin(a) * rEdge, waveY, Math.cos(a) * rEdge]);
        rimRadii.push(L.rRimTube * (0.68 + 0.32 * Math.pow(endTaper, 0.3)));
    }
    const rimGeo = makeTaperedTube(rimPts, rimRadii, rimSteps, 10, { capEnds: true });
    const rimWall = markNamedPart(makeMesh('arena_rim_wall', rimGeo, matRim));
    animGroup.add(rimWall);

    // 4. Central arena hub boss, 512px lotus-ring decal & 9 radial leaf veins
    const hubGeo = makeLatheProfile([
        [0, -0.02 * S],
        [L.rHub * 1.06, -0.02 * S],
        [L.rHub, L.hubH * 0.65],
        [L.rHub * 0.90, L.hubH],
        [0, L.hubH]
    ], lodSeg(24, 16));
    const arenaHub = markNamedPart(makeMesh('arena_center_hub', hubGeo, matRim));
    arenaHub.position.set(0, L.deckTopY - 0.008 * S, 0);
    animGroup.add(arenaHub);

    mountSurfaceDecal('arena_center_emblem', arenaHub, emblemMat, [L.rHub * 1.62, L.rHub * 1.62], {
        face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    const veinAngles = [0.58, 1.16, 1.78, 2.42, Math.PI, 3.86, 4.50, 5.12, 5.70];
    for (let vi = 0; vi < veinAngles.length; vi++) {
        const a = veinAngles[vi];
        const rEnd = L.rPad * 0.93;
        const vPts = [
            [Math.sin(a) * L.rHub * 0.85, L.deckTopY + 0.018 * S, Math.cos(a) * L.rHub * 0.85],
            [Math.sin(a + 0.03) * rEnd * 0.54, L.deckTopY + 0.024 * S, Math.cos(a + 0.03) * rEnd * 0.54],
            [Math.sin(a) * rEnd, L.deckTopY + 0.036 * S, Math.cos(a) * rEnd]
        ];
        const vGeo = makeTaperedTube(vPts, [0.056 * S, 0.042 * S, 0.024 * S], 10, 7, {
            profile: 'd_trim', normalHint: [0, 1, 0], capEnds: true
        });
        animGroup.add(makeMesh(`pad_vein_${vi + 1}`, vGeo, matVein));
    }

    // 5. Front (+Z) V-notch driftwood entry bridge with lashings & corner pegs
    const bridgeZ = L.rPad * 0.66;
    const bridgeSpanW = Math.sin(L.notchHalfRad) * bridgeZ * 2 + 0.62 * S;
    const bridgePlank = markNamedPart(makeMesh(
        'arena_notch_bridge',
        bakeConvexEdgeHighlight(makeRoundedBox(bridgeSpanW, 0.10 * S, 0.56 * S, 0.028 * S, 2, 2.45)),
        matWood
    ));
    bridgePlank.position.set(0, L.deckTopY + 0.032 * S, bridgeZ);
    animGroup.add(bridgePlank);

    const pegGeo = makeLatheProfile([
        [0, 0], [0.048 * S, 0], [0.042 * S, 0.22 * S], [0.028 * S, 0.25 * S], [0, 0.25 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const px = sgn * (bridgeSpanW * 0.42);
        const peg = makeMesh(`bridge_peg_${sgn > 0 ? 'l' : 'r'}`, pegGeo, matWood);
        peg.position.set(px, L.deckTopY - 0.03 * S, bridgeZ + 0.16 * S);
        peg.rotation.z = -sgn * 0.06;
        animGroup.add(peg);

        const lashPts = [
            [px - 0.04 * S, L.deckTopY + 0.088 * S, bridgeZ - 0.24 * S],
            [px, L.deckTopY + 0.095 * S, bridgeZ],
            [px + 0.04 * S, L.deckTopY + 0.088 * S, bridgeZ + 0.24 * S]
        ];
        animGroup.add(makeMesh(`bridge_lash_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(lashPts, 0.018 * S, 8, 6, { capEnds: true }), matBronze));
    }
    pegGeo.dispose();

    // 6. Asymmetric mossy arena rocks & glossy water dewdrops
    const rockSpecs = [
        { name: 'arena_rock_1', ang: 2.38, rFrac: 0.78, rad: 0.34 * S, sy: 0.64 },
        { name: 'arena_rock_2', ang: 2.66, rFrac: 0.80, rad: 0.22 * S, sy: 0.72 },
        { name: 'arena_rock_3', ang: -1.42, rFrac: 0.80, rad: 0.27 * S, sy: 0.60 }
    ];
    for (const rk of rockSpecs) {
        const rx = Math.sin(rk.ang) * L.rPad * rk.rFrac;
        const rz = Math.cos(rk.ang) * L.rPad * rk.rFrac;
        const rGeo = makeSmoothBlob(rk.rad, { wSeg: 12, hSeg: 9, amp: 0.12, scaleX: 1.18, scaleY: rk.sy, scaleZ: 1.04 });
        const rock = makeMesh(rk.name, rGeo, matStone);
        rock.position.set(rx, L.deckTopY + rk.rad * rk.sy * 0.56, rz);
        rock.rotation.y = rk.ang + (rand() - 0.5) * 0.4;
        animGroup.add(rock);
    }

    const mossCap = makeMesh('arena_rock_moss_cap', makeSmoothBlob(0.20 * S, { wSeg: 10, hSeg: 7, amp: 0.14, scaleX: 1.3, scaleY: 0.38, scaleZ: 1.1 }), matMoss);
    mossCap.position.set(Math.sin(2.38) * L.rPad * 0.78, L.deckTopY + 0.34 * S * 0.64 * 0.96, Math.cos(2.38) * L.rPad * 0.78);
    animGroup.add(mossCap);

    const dewGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.12, scaleY: 0.76, scaleZ: 1.06 });
    for (const [di, dang, dr] of [[1, 0.86, 0.56], [2, -0.78, 0.48], [3, 1.95, 0.52]]) {
        const dw = makeMesh(`dewdrop_${di}`, dewGeo, matDew, false);
        dw.position.set(Math.sin(dang) * L.rPad * dr, L.deckTopY + 0.036 * S, Math.cos(dang) * L.rPad * dr);
        animGroup.add(dw);
    }
    dewGeo.dispose();

    // 7. Structure Knob 1: Giant blooming lotus, lotus bud, cattails & bioluminescent reed lanterns
    if (hasLotusAndLanterns) {
        const lotusAng = -2.48;
        const lotusX = Math.sin(lotusAng) * L.rPad * 0.76;
        const lotusZ = Math.cos(lotusAng) * L.rPad * 0.76;
        const lotusY = L.deckTopY + 0.03 * S;

        const lotusBase = makeMesh('lotus_calyx_base', makeLatheProfile([
            [0, -0.02 * S], [0.28 * S, -0.02 * S], [0.34 * S, 0.08 * S], [0.22 * S, 0.14 * S], [0, 0.14 * S]
        ], 14), matRim);
        lotusBase.position.set(lotusX, lotusY, lotusZ);
        animGroup.add(lotusBase);

        const outerPetalGeo = makeBeveledExtrude([
            [0, 0], [0.16 * S, 0.14 * S], [0.14 * S, 0.42 * S], [0, 0.58 * S], [-0.14 * S, 0.42 * S], [-0.16 * S, 0.14 * S]
        ], 0.052 * S, 0.016 * S, { cornerRadius: 0.03 * S });
        for (let pi = 0; pi < 6; pi++) {
            const pa = (pi / 6) * Math.PI * 2 + 0.2;
            const pet = makeMesh(`lotus_outer_petal_${pi + 1}`, outerPetalGeo, matPetal);
            pet.position.set(lotusX + Math.sin(pa) * 0.14 * S, lotusY + 0.06 * S, lotusZ + Math.cos(pa) * 0.14 * S);
            pet.rotation.set(0, pa, 0);
            pet.rotateX(0.92);
            animGroup.add(pet);
        }
        outerPetalGeo.dispose();

        const innerPetalGeo = makeBeveledExtrude([
            [0, 0], [0.12 * S, 0.12 * S], [0.10 * S, 0.34 * S], [0, 0.46 * S], [-0.10 * S, 0.34 * S], [-0.12 * S, 0.12 * S]
        ], 0.044 * S, 0.014 * S, { cornerRadius: 0.025 * S });
        for (let pi = 0; pi < 5; pi++) {
            const pa = (pi / 5) * Math.PI * 2 + 0.55;
            const pet = makeMesh(`lotus_inner_petal_${pi + 1}`, innerPetalGeo, matPetal);
            pet.position.set(lotusX + Math.sin(pa) * 0.08 * S, lotusY + 0.10 * S, lotusZ + Math.cos(pa) * 0.08 * S);
            pet.rotation.set(0, pa, 0);
            pet.rotateX(0.52);
            animGroup.add(pet);
        }
        innerPetalGeo.dispose();

        const stamenCore = markNamedPart(makeMesh('lotus_stamen_core', makeLatheProfile([
            [0, 0], [0.11 * S, 0.02 * S], [0.14 * S, 0.14 * S], [0.09 * S, 0.22 * S], [0, 0.24 * S]
        ], 14), matGlow, false));
        stamenCore.position.set(lotusX, lotusY + 0.09 * S, lotusZ);
        animGroup.add(stamenCore);

        const budAng = 1.48;
        const budX = Math.sin(budAng) * L.rPad * 0.80;
        const budZ = Math.cos(budAng) * L.rPad * 0.80;
        const lotusBud = markNamedPart(makeMesh('lotus_side_bud', makeLatheProfile([
            [0, -0.02 * S], [0.10 * S, 0], [0.19 * S, 0.16 * S], [0.14 * S, 0.36 * S], [0.04 * S, 0.48 * S], [0, 0.51 * S]
        ], 14), matPetal));
        lotusBud.position.set(budX, L.deckTopY + 0.02 * S, budZ);
        lotusBud.rotation.z = -0.14;
        animGroup.add(lotusBud);

        const lanternConfigs = [
            { tag: 'l', ang: 2.12, h: 1.24 * S, leanIn: 0.26 * S },
            { tag: 'r', ang: -0.92, h: 1.06 * S, leanIn: 0.22 * S }
        ];
        const capGeo = makeLatheProfile([
            [0, 0], [0.14 * S, 0.02 * S], [0.10 * S, 0.08 * S], [0.03 * S, 0.14 * S], [0, 0.15 * S]
        ], 12);
        const rOrb = 0.095 * S;
        const orbGeo = makeSmoothBlob(rOrb, { wSeg: 12, hSeg: 10, amp: 0.04, scaleY: 1.15 });
        for (const cfg of lanternConfigs) {
            const bx = Math.sin(cfg.ang) * L.rPad * 0.84;
            const bz = Math.cos(cfg.ang) * L.rPad * 0.84;
            const ix = -Math.sin(cfg.ang);
            const iz = -Math.cos(cfg.ang);
            const tipX = bx + ix * cfg.leanIn;
            const tipY = L.deckTopY + cfg.h;
            const tipZ = bz + iz * cfg.leanIn;

            const stalkPts = [
                [bx, L.deckTopY - 0.02 * S, bz],
                [bx + ix * cfg.leanIn * 0.30, L.deckTopY + cfg.h * 0.58, bz + iz * cfg.leanIn * 0.30],
                [bx + ix * cfg.leanIn * 0.78, L.deckTopY + cfg.h * 1.04, bz + iz * cfg.leanIn * 0.78],
                [tipX, tipY, tipZ]
            ];
            animGroup.add(makeMesh(`reed_lantern_stalk_${cfg.tag}`, makeTaperedTube(stalkPts, [0.046 * S, 0.036 * S, 0.026 * S, 0.020 * S], 12, 8, { capEnds: true }), matRim));

            const cap = makeMesh(`reed_lantern_cap_${cfg.tag}`, capGeo, matBronze);
            cap.position.set(tipX, tipY - 0.04 * S, tipZ);
            animGroup.add(cap);

            const orb = markNamedPart(makeMesh(`reed_lantern_orb_${cfg.tag}`, orbGeo, matGlow, false));
            orb.position.set(tipX, tipY - 0.12 * S, tipZ);
            animGroup.add(orb);
        }
        capGeo.dispose();
        orbGeo.dispose();

        const catHeadGeo = makeLatheProfile([
            [0, 0], [0.048 * S, 0.02 * S], [0.056 * S, 0.16 * S], [0.048 * S, 0.30 * S], [0, 0.33 * S]
        ], 10);
        for (let ci = 0; ci < 3; ci++) {
            const cAng = 2.86 + ci * 0.12;
            const cx = Math.sin(cAng) * L.rPad * 0.84;
            const cz = Math.cos(cAng) * L.rPad * 0.84;
            const cH = (0.86 + ci * 0.14) * S;
            const cTiltX = Math.sin(cAng) * 0.10 * S;
            const cTiltZ = Math.cos(cAng) * 0.10 * S;
            const cPts = [
                [cx, L.deckTopY - 0.02 * S, cz],
                [cx + cTiltX * 0.5, L.deckTopY + cH * 0.55, cz + cTiltZ * 0.5],
                [cx + cTiltX, L.deckTopY + cH, cz + cTiltZ]
            ];
            animGroup.add(makeMesh(`cattail_stalk_${ci + 1}`, makeTaperedTube(cPts, [0.024 * S, 0.018 * S, 0.012 * S], 8, 6, { capEnds: true }), matVein));
            const head = makeMesh(`cattail_head_${ci + 1}`, catHeadGeo, matCattail);
            head.position.set(cx + cTiltX * 0.88, L.deckTopY + cH - 0.28 * S, cz + cTiltZ * 0.88);
            animGroup.add(head);
        }
        catHeadGeo.dispose();
    }

    // 8. Structure Knob 2: Flanking satellite mini lily pads & front river stepping stone (strictly inside pond plinth)
    if (hasSteppingPads) {
        const miniConfigs = [
            { id: 1, ang: 0.72, rMini: 0.44 * S },
            { id: 2, ang: -0.84, rMini: 0.38 * S },
            { id: 3, ang: 3.45, rMini: 0.42 * S }
        ];
        for (const mc of miniConfigs) {
            const dist = Math.min(L.rPad + mc.rMini + 0.10 * S, L.rPond - mc.rMini - 0.08 * S);
            const mx = Math.sin(mc.ang) * dist;
            const mz = Math.cos(mc.ang) * dist;
            const mPts = [[0, 0]];
            const mSteps = 18;
            for (let k = 0; k <= mSteps; k++) {
                const a = 0.32 + (k / mSteps) * (Math.PI * 2 - 0.64);
                mPts.push([Math.sin(a) * mc.rMini, -Math.cos(a) * mc.rMini]);
            }
            const mGeo = makeBeveledExtrude(mPts, 0.075 * S, 0.018 * S, { axis: 'y', cornerRadius: 0.02 * S });
            mGeo.computeBoundingBox();
            const mMinY = mGeo.boundingBox ? mGeo.boundingBox.min.y : 0;
            const mPad = makeMesh(`mini_pad_${mc.id}`, mGeo, matLeaf);
            mPad.position.set(mx, L.waterH + 0.025 * S - mMinY, mz);
            mPad.rotation.y = mc.ang + 0.8;
            animGroup.add(mPad);

            const mStem = makeMesh(`mini_pad_stem_${mc.id}`, makeLatheProfile([
                [0, L.waterH * 0.4], [0.08 * S, L.waterH * 0.4], [0.06 * S, L.waterH + 0.04 * S], [0, L.waterH + 0.04 * S]
            ], 8), matRim);
            mStem.position.set(mx, 0, mz);
            animGroup.add(mStem);
        }

        const stepZ = Math.min(L.rPad + 0.42 * S, L.rPond - 0.38 * S);
        const stepStone = markNamedPart(makeMesh(
            'stepping_stone_front',
            makeSmoothBlob(0.34 * S, { wSeg: 12, hSeg: 8, amp: 0.08, scaleX: 1.35, scaleY: 0.42, scaleZ: 0.92 }),
            matStone
        ));
        stepStone.position.set(0, L.waterH + 0.06 * S, stepZ);
        animGroup.add(stepStone);
    }

    // 9. Gameplay sockets & analytical physics colliders
    addSocket('front_entry', animGroup, [0, L.deckTopY + 0.08 * S, L.rPad * 0.72], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small']
    });
    addSocket('tile_center', animGroup, [0, L.hubTopY, 0], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'vfx_status']
    });

    addAutoCollider([padDeck, rimWall], { name: 'col_arena_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(pondPlinth, { name: 'col_pond_base', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}