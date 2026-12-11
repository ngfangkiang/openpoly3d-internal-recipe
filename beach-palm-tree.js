// Asset: beach_palm_tree | Pack: tropical_island | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'beach_palm_tree',
    name: 'Beach Palm Tree',
    pack: 'tropical_island',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_hero', 'tropical_prop', 'night_accent', 'equippable_sockets'],
    sceneTags: ['palm', 'tree', 'beach', 'tropical', 'island', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunlit_emerald', options: ['sunlit_emerald', 'golden_sunset', 'coral_lagoon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 4.8, min: 3.8, max: 6.0, step: 0.2 },
        trunkLean: { type: 'number', group: 'proportion', default: 0.75, min: 0.25, max: 1.25, step: 0.1 },
        frondCount: { type: 'integer', group: 'structure', default: 9, min: 6, max: 12, step: 1 },
        hasBeachProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Sunlit Beach Palm', values: { colorway: 'sunlit_emerald', accentColor: '', trunkHeight: 4.8, trunkLean: 0.75, frondCount: 9, hasBeachProps: true, nightMode: false } },
        compact_min: { label: 'Young Coastal Palm', values: { colorway: 'sunlit_emerald', accentColor: '', trunkHeight: 3.8, trunkLean: 0.35, frondCount: 6, hasBeachProps: false, nightMode: false } },
        grand_max: { label: 'Grand Lagoon Palm', values: { colorway: 'coral_lagoon', accentColor: '', trunkHeight: 6.0, trunkLean: 1.05, frondCount: 12, hasBeachProps: true, nightMode: false } },
        night_or_state: { label: 'Tiki Lantern Night', values: { colorway: 'golden_sunset', accentColor: '#FF9E2C', trunkHeight: 4.8, trunkLean: 0.85, frondCount: 10, hasBeachProps: true, nightMode: true } },
        alt_silhouette: { label: 'Windswept Shore Palm', values: { colorway: 'golden_sunset', accentColor: '#FF6B8B', trunkHeight: 5.2, trunkLean: 1.25, frondCount: 8, hasBeachProps: false, nightMode: false } }
    },
    relatedAssets: ['tropical_tiki_torch', 'island_beach_umbrella', 'coral_reef_cluster', 'wooden_beach_pier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeLoftSurface,
        makeBeveledExtrude, makeSmoothBlob, makeFaceted, makeStrutBetween,
        makeGroundFoliageClump, makeFoliageAlphaTexture, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunlit_emerald', 'golden_sunset', 'coral_lagoon'], 'sunlit_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 3.8, 6.0, 4.8);
    const trunkLean = clamp(options.trunkLean, 0.25, 1.25, 0.75);
    const frondCount = clampInt(options.frondCount, 6, 12, 9);
    const hasBeachProps = options.hasBeachProps !== undefined ? Boolean(options.hasBeachProps) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, trunkHeight, trunkLean, frondCount, hasBeachProps, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sunlit_emerald: { sand: '#E6CA8E', wetSand: '#C9A86C', bark: '#8B6342', barkRing: '#6E4B2E', frond: '#3E9B4F', frondTip: '#6BC259', coconut: '#5A3820', rock: '#8A867C', accent: '#FF6B5A', glow: '#FF9E2C' },
        golden_sunset: { sand: '#E2BA7B', wetSand: '#BD9259', bark: '#7E5536', barkRing: '#5E3D24', frond: '#4E8F3E', frondTip: '#89B846', coconut: '#52321C', rock: '#7D746B', accent: '#FF7D45', glow: '#FFB13D' },
        coral_lagoon: { sand: '#EFE0B8', wetSand: '#CEBC94', bark: '#967252', barkRing: '#745438', frond: '#2F9B6E', frondTip: '#56C48B', coconut: '#5E3C24', rock: '#8C918E', accent: '#FF5C8A', glow: '#4DE8FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.sunlit_emerald;
    const accentHex = resolveHex(accentColor, pal.accent);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        trunkHeight,
        trunkLean,
        frondCount,
        hasBeachProps,
        rPlinth: 1.38,
        plinthH: 0.28,
        rTrunkBase: 0.27,
        rTrunkMid: 0.19,
        rTrunkTop: 0.145,
        leanX: trunkLean * 0.34,
        leanZ: trunkLean * 0.92,
        rCrown: 0.23,
        crownH: 0.42,
        frondLenOuter: 2.05 + (trunkHeight - 4.8) * 0.14,
        frondLenInner: 1.52 + (trunkHeight - 4.8) * 0.10,
        rCoconut: 0.135,
        rLantern: 0.12
    });

    const matSand = makeMat('mat_palm_sand', 'stone_mineral', { color: pal.sand, roughness: 0.90, metalness: 0.02, aoMode: 'warm' });
    const matWetSand = makeMat('mat_palm_wet_sand', 'stone_mineral', { color: pal.wetSand, roughness: 0.84, metalness: 0.02, aoMode: 'warm' });
    const matRock = makeMat('mat_palm_rock', 'stone_mineral', { color: pal.rock, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matBark = makeMat('mat_palm_bark', 'wood_natural', { color: pal.bark, roughness: 0.84, metalness: 0.02, microKind: 'bark', aoMode: 'warm' });
    const matBarkRing = makeMat('mat_palm_bark_ring', 'wood_natural', { color: pal.barkRing, roughness: 0.78, metalness: 0.02, microKind: 'bark' });
    const matFrond = makeMat('mat_palm_frond', 'primary_surface', { color: pal.frond, roughness: 0.46, metalness: 0.04, aoMode: 'warm' });
    const matFrondTip = makeMat('mat_palm_frond_tip', 'secondary_trim', { color: pal.frondTip, roughness: 0.42, metalness: 0.04, aoMode: 'warm' });
    const matCoconut = makeMat('mat_palm_coconut', 'wood_natural', { color: pal.coconut, roughness: 0.64, metalness: 0.04, microKind: 'cork' });
    const matAccent = makeMat('mat_palm_accent', 'cloth_accent', { color: accentHex, roughness: 0.44, metalness: 0.05 });
    const matBrass = makeMat('mat_palm_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matLanternGlow = makeMat('mat_palm_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const fernTex = makeFoliageAlphaTexture('fern_frond', { size: 256, baseColor: pal.frond, tipColor: pal.frondTip });
    const matFern = makeMat('mat_palm_fern_card', 'primary_surface', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.54, metalness: 0.02, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunlit_emerald;
        const aHex = rHex(applied.accentColor, p.accent);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_palm_sand) matByName.mat_palm_sand.color.set(p.sand);
        if (matByName.mat_palm_wet_sand) matByName.mat_palm_wet_sand.color.set(p.wetSand);
        if (matByName.mat_palm_rock) matByName.mat_palm_rock.color.set(p.rock);
        if (matByName.mat_palm_bark) matByName.mat_palm_bark.color.set(p.bark);
        if (matByName.mat_palm_bark_ring) matByName.mat_palm_bark_ring.color.set(p.barkRing);
        if (matByName.mat_palm_frond) matByName.mat_palm_frond.color.set(p.frond);
        if (matByName.mat_palm_frond_tip) matByName.mat_palm_frond_tip.color.set(p.frondTip);
        if (matByName.mat_palm_coconut) matByName.mat_palm_coconut.color.set(p.coconut);
        if (matByName.mat_palm_accent) matByName.mat_palm_accent.color.set(aHex);
        if (matByName.mat_palm_lantern_glow) {
            matByName.mat_palm_lantern_glow.color.set(gHex);
            setDayEmissive(matByName.mat_palm_lantern_glow, gHex, 0.16);
            setNightEmissive(matByName.mat_palm_lantern_glow, gHex, 1.55);
        }
    });

    const evalPlinthY = (r) => {
        const u = Math.min(1, r / L.rPlinth);
        return L.plinthH * (1 - u * u * 0.46);
    };

    const evalTrunkPoint = (t) => {
        const x = L.leanX * (t * t * 0.85 + Math.sin(t * Math.PI) * 0.15);
        const y = (L.plinthH - 0.05) + L.trunkHeight * t;
        const z = L.leanZ * Math.sin(t * Math.PI * 0.62) * (0.45 + 0.55 * t);
        return [x, y, z];
    };

    const evalTrunkRadius = (t) => {
        if (t < 0.18) {
            const k = 1 - t / 0.18;
            return L.rTrunkBase + k * k * (L.rTrunkBase * 0.52);
        }
        return L.rTrunkBase * (1 - t) + L.rTrunkTop * t - Math.sin(t * Math.PI) * 0.015;
    };

    const plinthPts = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, 0.06],
        [L.rPlinth * 0.94, 0.14],
        [L.rPlinth * 0.70, L.plinthH * 0.78],
        [L.rPlinth * 0.34, L.plinthH * 0.96],
        [0, L.plinthH]
    ];
    const plinth = markNamedPart(makeMesh('palm_sand_plinth', makeLatheProfile(plinthPts, 20), matSand));
    animGroup.add(plinth);

    const rimPts = [
        [0, 0],
        [L.rPlinth * 1.03, 0],
        [L.rPlinth * 1.04, 0.04],
        [L.rPlinth * 0.99, 0.085],
        [L.rPlinth * 0.88, 0.09],
        [0, 0.08]
    ];
    const wetRim = makeMesh('palm_wet_sand_rim', makeLatheProfile(rimPts, 20), matWetSand);
    wetRim.position.y = 0.002;
    animGroup.add(wetRim);

    for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2 + 0.28 + (rand() - 0.5) * 0.24;
        const rReach = 0.56 + rand() * 0.16;
        const rootPts = [
            [Math.cos(ang) * 0.12, L.plinthH + 0.22, Math.sin(ang) * 0.12],
            [Math.cos(ang) * (rReach * 0.52), evalPlinthY(rReach * 0.52) + 0.06, Math.sin(ang) * (rReach * 0.52)],
            [Math.cos(ang) * rReach, evalPlinthY(rReach) - 0.04, Math.sin(ang) * rReach]
        ];
        const rootMesh = makeMesh(`palm_root_flare_${i + 1}`, makeTaperedTube(rootPts, [0.115, 0.085, 0.045], 6, 6), matBark);
        animGroup.add(rootMesh);
    }

    const trunkSamples = 14;
    const trunkPts = [];
    const trunkRadii = [];
    for (let i = 0; i <= trunkSamples; i++) {
        const t = i / trunkSamples;
        trunkPts.push(evalTrunkPoint(t));
        trunkRadii.push(evalTrunkRadius(t));
    }
    const trunkMesh = markNamedPart(makeMesh('palm_trunk_main', makeTaperedTube(trunkPts, trunkRadii, 16, 10), matBark));
    animGroup.add(trunkMesh);

    const ringCount = Math.round(6 + (L.trunkHeight - 3.8) * 1.5);
    const upVec = new THREE.Vector3(0, 1, 0);
    const tmpDir = new THREE.Vector3();
    for (let i = 0; i < ringCount; i++) {
        const t = 0.12 + (i / (ringCount - 1)) * 0.78;
        const p0 = evalTrunkPoint(Math.max(0, t - 0.02));
        const p1 = evalTrunkPoint(Math.min(1, t + 0.02));
        const pC = evalTrunkPoint(t);
        const rT = evalTrunkRadius(t);
        const rCollar = rT + 0.032;
        const ringGeo = makeLatheProfile([
            [0, -0.055],
            [rT * 0.92, -0.055],
            [rCollar, -0.015],
            [rCollar * 1.03, 0.025],
            [rT * 0.94, 0.06],
            [0, 0.06]
        ], 10);
        const ringMesh = makeMesh(`palm_bark_ring_${i + 1}`, ringGeo, matBarkRing);
        ringMesh.position.set(pC[0], pC[1], pC[2]);
        tmpDir.set(p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]).normalize();
        ringMesh.quaternion.setFromUnitVectors(upVec, tmpDir);
        ringMesh.rotateX((rand() - 0.5) * 0.08);
        ringMesh.rotateZ((rand() - 0.5) * 0.08);
        animGroup.add(ringMesh);
    }

    const crownTop = evalTrunkPoint(1.0);
    const crownPrev = evalTrunkPoint(0.94);
    tmpDir.set(crownTop[0] - crownPrev[0], crownTop[1] - crownPrev[1], crownTop[2] - crownPrev[2]).normalize();

    const canopyGroup = makeGroup('palm_canopy_group');
    canopyGroup.position.set(crownTop[0], crownTop[1], crownTop[2]);
    animGroup.add(canopyGroup);

    const crownPts = [
        [0, -0.14],
        [L.rTrunkTop * 0.95, -0.14],
        [L.rCrown * 1.04, 0.04],
        [L.rCrown * 0.92, 0.20],
        [L.rCrown * 0.52, L.crownH * 0.85],
        [0, L.crownH]
    ];
    const crownHeart = markNamedPart(makeMesh('palm_crown_heart', makeLatheProfile(crownPts, 12), matBarkRing));
    canopyGroup.add(crownHeart);

    const leafProfile = [
        [0.035, 0.0],
        [0.055, 0.44],
        [-0.085, 1.0],
        [-0.025, 0.44],
        [-0.048, 0.0],
        [-0.025, -0.44],
        [-0.085, -1.0],
        [0.055, -0.44]
    ];

    const buildFrond = (idx, yaw, len, liftH, droopY, bladeW, isInner) => {
        const fGroup = makeGroup(`palm_frond_node_${idx}`);
        fGroup.position.set(0, isInner ? 0.24 : 0.14, 0);
        fGroup.rotation.y = yaw;
        fGroup.rotation.z = (rand() - 0.5) * 0.14;
        canopyGroup.add(fGroup);

        const segs = 6;
        const spinePts = [];
        for (let k = 0; k <= segs; k++) {
            const u = k / segs;
            const fz = 0.04 + u * len;
            const fy = Math.sin(u * Math.PI * 0.78) * liftH - u * u * droopY;
            spinePts.push([0, fy, fz]);
        }

        const spineMesh = makeMesh(
            `palm_frond_spine_${idx}`,
            makeTaperedTube(spinePts, [0.036, 0.026, 0.012], 7, 5),
            matBark
        );
        spineMesh.position.y = -0.018;
        fGroup.add(spineMesh);

        const stations = [
            { t: 0.0, profile: leafProfile, scaleX: 0.35, scaleY: bladeW * 0.18 },
            { t: 0.18, profile: leafProfile, scaleX: 0.85, scaleY: bladeW * 0.72 },
            { t: 0.42, profile: leafProfile, scaleX: 1.0, scaleY: bladeW },
            { t: 0.74, profile: leafProfile, scaleX: 0.82, scaleY: bladeW * 0.78 },
            { t: 1.0, profile: leafProfile, scaleX: 0.32, scaleY: bladeW * 0.14 }
        ];
        const bladeGeo = makeLoftSurface(spinePts, stations, {
            tubularSeg: 9,
            normalHint: [0, 1, 0],
            binormalHint: [1, 0, 0],
            smoothCapNormals: true
        });
        const bladeMesh = makeMesh(`palm_frond_blade_${idx}`, bladeGeo, isInner ? matFrondTip : matFrond);
        fGroup.add(bladeMesh);
    };

    const outerCount = Math.max(4, Math.ceil(L.frondCount * 0.62));
    const innerCount = L.frondCount - outerCount;
    for (let i = 0; i < outerCount; i++) {
        const yaw = (i / outerCount) * Math.PI * 2 + (rand() - 0.5) * 0.18;
        const len = L.frondLenOuter * (0.92 + rand() * 0.16);
        buildFrond(i + 1, yaw, len, 0.52 + rand() * 0.14, 0.86 + rand() * 0.18, 0.42, false);
    }
    for (let i = 0; i < innerCount; i++) {
        const yaw = ((i + 0.5) / Math.max(1, innerCount)) * Math.PI * 2 + 0.32 + (rand() - 0.5) * 0.2;
        const len = L.frondLenInner * (0.92 + rand() * 0.14);
        buildFrond(outerCount + i + 1, yaw, len, 0.76 + rand() * 0.14, 0.48 + rand() * 0.14, 0.34, true);
    }

    for (let i = 0; i < 3; i++) {
        const yaw = (i / 3) * Math.PI * 2 + 0.65;
        const shootPts = [[0, 0.28, 0.02], [0, 0.62, 0.22], [0, 0.88, 0.52]];
        const shootGeo = makeLoftSurface(shootPts, [
            { t: 0.0, profile: leafProfile, scaleX: 0.3, scaleY: 0.08 },
            { t: 0.5, profile: leafProfile, scaleX: 0.7, scaleY: 0.19 },
            { t: 1.0, profile: leafProfile, scaleX: 0.25, scaleY: 0.06 }
        ], { tubularSeg: 6, normalHint: [0, 1, 0], binormalHint: [1, 0, 0], smoothCapNormals: true });
        const shoot = makeMesh(`palm_crown_shoot_${i + 1}`, shootGeo, matFrondTip);
        shoot.rotation.y = yaw;
        canopyGroup.add(shoot);
    }

    const cocoCount = hasBeachProps ? 5 : 3;
    const cocoGeo = makeSmoothBlob(L.rCoconut, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.94, scaleY: 1.12, scaleZ: 0.94 });
    for (let i = 0; i < cocoCount; i++) {
        const ang = (i / cocoCount) * Math.PI * 2 + 0.4;
        const cMesh = makeMesh(`palm_coconut_${i + 1}`, cocoGeo, matCoconut);
        const rOrb = L.rCrown * 0.82;
        cMesh.position.set(Math.cos(ang) * rOrb, -0.04 - (i % 2) * 0.08, Math.sin(ang) * rOrb);
        cMesh.rotation.set((rand() - 0.5) * 0.4, ang, (rand() - 0.5) * 0.4);
        canopyGroup.add(cMesh);
    }
    cocoGeo.dispose();

    if (hasBeachProps) {
        const rockDefs = [
            { x: -0.64, z: -0.46, r: 0.28, sx: 1.25, sy: 0.74, sz: 1.05 },
            { x: -0.34, z: -0.68, r: 0.20, sx: 1.1, sy: 0.68, sz: 1.18 },
            { x: 0.62, z: -0.42, r: 0.22, sx: 1.2, sy: 0.64, sz: 0.96 }
        ];
        for (const [idx, rd] of rockDefs.entries()) {
            const dist = Math.hypot(rd.x, rd.z);
            const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rd.r, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: rd.sx, scaleY: rd.sy, scaleZ: rd.sz, seed: 41 + idx * 17 })));
            const rock = makeMesh(`beach_coastal_rock_${idx + 1}`, rGeo, matRock);
            rock.position.set(rd.x, evalPlinthY(dist) + rd.r * rd.sy * 0.42 - 0.03, rd.z);
            rock.rotation.y = rand() * Math.PI * 2;
            animGroup.add(rock);
        }

        const fernCoords = [[-0.52, 0.36], [0.56, 0.28], [-0.14, -0.64]];
        for (const [fi, [fx, fz]] of fernCoords.entries()) {
            const fern = makeGroundFoliageClump(`beach_fern_clump_${fi + 1}`, matFern, { blades: 6, width: 0.42, height: 0.44, tiltDeg: 38 });
            fern.position.set(fx, evalPlinthY(Math.hypot(fx, fz)) - 0.025, fz);
            fern.rotation.y = rand() * Math.PI * 2;
            animGroup.add(fern);
        }

        const starPts = [];
        for (let k = 0; k < 10; k++) {
            const a = (k / 10) * Math.PI * 2;
            const rad = k % 2 === 0 ? 0.16 : 0.068;
            starPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
        }
        const starGeo = makeBeveledExtrude(starPts, 0.045, 0.015, { axis: 'y', cornerRadius: 0.018 });
        const starfish = markNamedPart(makeMesh('beach_starfish', starGeo, matAccent));
        const sx = 0.48, sz = 0.58;
        starfish.position.set(sx, evalPlinthY(Math.hypot(sx, sz)) + 0.012, sz);
        starfish.rotation.set(0.10, 0.55, -0.08);
        animGroup.add(starfish);

        const driftPlank = makeMesh('beach_driftwood_plank', makeRoundedBox(0.56, 0.08, 0.28, 0.025, 2, 2.4), matBarkRing);
        const dx = -0.34, dz = 0.66;
        driftPlank.position.set(dx, evalPlinthY(Math.hypot(dx, dz)) + 0.02, dz);
        driftPlank.rotation.set(0.08, 0.36, 0.06);
        animGroup.add(driftPlank);

        const compassMat = makeCanvasDecal('mat_beach_compass_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: pal.barkRing, primaryColor: '#F3D28B', accentColor: accentHex });
        }, { width: 512, height: 512, clipCircle: true, roughness: 0.42, metalness: 0.12 });
        mountSurfaceDecal('beach_driftwood_compass', driftPlank, compassMat, [0.22, 0.22], { face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup });

        const pAttach = evalTrunkPoint(0.50);
        const pBrace = evalTrunkPoint(0.40);
        const pTip = [pAttach[0] - 0.54, pAttach[1] + 0.16, pAttach[2] + 0.30];
        const pMid = [(pAttach[0] + pTip[0]) * 0.5, (pAttach[1] + pTip[1]) * 0.5, (pAttach[2] + pTip[2]) * 0.5];
        makeStrutBetween('tiki_lantern_arm', pAttach, pTip, [0.032, 0.024], matBarkRing, { parent: animGroup, embed: 0.04 });
        makeStrutBetween('tiki_lantern_brace', pBrace, pMid, 0.022, matBarkRing, { parent: animGroup, embed: 0.035 });

        const lanternTopY = pTip[1] - 0.22;
        makeStrutBetween('tiki_lantern_chain', pTip, [pTip[0], lanternTopY + 0.02, pTip[2]], 0.011, matBrass, { parent: animGroup, embed: 0.02 });

        const lanternGroup = makeGroup('tiki_lantern_assembly');
        lanternGroup.position.set(pTip[0], lanternTopY, pTip[2]);
        animGroup.add(lanternGroup);

        const capGeo = makeLatheProfile([[0, 0], [L.rLantern * 1.18, 0], [L.rLantern * 1.12, 0.045], [L.rLantern * 0.45, 0.10], [0, 0.11]], 12);
        const lanternCap = markNamedPart(makeMesh('tiki_lantern_cap', capGeo, matBrass));
        lanternGroup.add(lanternCap);

        const coreGeo = makeLatheProfile([[0, -0.26], [L.rLantern * 0.72, -0.26], [L.rLantern * 0.88, -0.14], [L.rLantern * 0.78, 0.0], [0, 0.0]], 12);
        const lanternCore = markNamedPart(makeMesh('tiki_lantern_glow_core', coreGeo, matLanternGlow, false));
        lanternGroup.add(lanternCore);

        const baseGeo = makeLatheProfile([[0, -0.32], [L.rLantern * 0.55, -0.32], [L.rLantern * 1.05, -0.27], [L.rLantern * 1.0, -0.24], [0, -0.24]], 12);
        const lanternBase = makeMesh('tiki_lantern_base', baseGeo, matBrass);
        lanternGroup.add(lanternBase);

        for (let k = 0; k < 4; k++) {
            const a = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
            const rx = Math.cos(a) * L.rLantern * 0.96;
            const rz = Math.sin(a) * L.rLantern * 0.96;
            makeStrutBetween(`tiki_lantern_rib_${k + 1}`, [rx, 0.0, rz], [rx, -0.26, rz], 0.012, matBarkRing, { parent: lanternGroup, embed: 0.015 });
        }
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.78], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('familiar_perch', animGroup, [crownTop[0], crownTop[1] + L.crownH + 0.04, crownTop[2]], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tile_center', animGroup, [0, L.plinthH, 0], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(plinth, { name: 'col_palm_sand_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(trunkMesh, { name: 'col_palm_trunk', type: 'capsule', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(canopyGroup, { name: 'col_palm_canopy', type: 'sphere', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}