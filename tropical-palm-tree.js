// Asset: tropical_palm_tree | Pack: tropical_island | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi curved coconut palm on a sand-and-coral island plinth
// with segmented bark collars, 3D lofted arching fronds, and optional tiki lantern.

export const meta = {
    id: 'tropical_palm_tree',
    name: 'Tropical Palm Tree',
    pack: 'tropical_island',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_hero', 'night_fireflies', 'equippable_sockets'],
    sceneTags: ['tree', 'palm', 'tropical', 'island', 'beach', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'lagoon_gold', options: ['lagoon_gold', 'sunset_coral', 'emerald_atoll'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 4.8, min: 3.8, max: 6.2, step: 0.4 },
        frondCount: { type: 'integer', group: 'structure', default: 7, min: 5, max: 9, step: 1 },
        hasCoconutsAndTikiLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Lagoon Coconut Palm', values: { colorway: 'lagoon_gold', accentColor: '', trunkHeight: 4.8, frondCount: 7, hasCoconutsAndTikiLantern: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Beach Sapling', values: { colorway: 'lagoon_gold', accentColor: '', trunkHeight: 3.8, frondCount: 5, hasCoconutsAndTikiLantern: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Atoll Palm', values: { colorway: 'emerald_atoll', accentColor: '', trunkHeight: 6.2, frondCount: 9, hasCoconutsAndTikiLantern: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Cove Night', values: { colorway: 'sunset_coral', accentColor: '#FF9E2C', trunkHeight: 5.2, frondCount: 8, hasCoconutsAndTikiLantern: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Breezy Reef Palm', values: { colorway: 'sunset_coral', accentColor: '#00E5FF', trunkHeight: 4.4, frondCount: 6, hasCoconutsAndTikiLantern: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tropical_tiki_hut', 'beach_wooden_pier', 'island_coral_reef', 'coconut_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeLoftSurface, makeSmoothBlob, makeStrutBetween, makeGroundFoliageClump,
        makeFoliageAlphaTexture, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['lagoon_gold', 'sunset_coral', 'emerald_atoll'], 'lagoon_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 3.8, 6.2, 4.8);
    const frondCount = clampInt(options.frondCount, 5, 9, 7);
    const hasCoconutsAndTikiLantern = options.hasCoconutsAndTikiLantern !== undefined ? Boolean(options.hasCoconutsAndTikiLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, trunkHeight, frondCount, hasCoconutsAndTikiLantern, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        lagoon_gold: {
            sand: '#E8CA8C', stone: '#9A9284', bark: '#9E6E46', barkDark: '#784E2C',
            leafMain: '#3F9E4C', leafLight: '#70BF4B', coconut: '#6B4226',
            coral: '#E8735A', brass: '#D4A24C', glow: '#FF9E2C'
        },
        sunset_coral: {
            sand: '#E6BFA0', stone: '#8E8286', bark: '#8E5B3E', barkDark: '#6A402A',
            leafMain: '#47944A', leafLight: '#85B84B', coconut: '#5C3720',
            coral: '#F06A6A', brass: '#DCAA52', glow: '#FF9E2C'
        },
        emerald_atoll: {
            sand: '#E2D0A4', stone: '#7C8A88', bark: '#8C6848', barkDark: '#684A30',
            leafMain: '#2E8B57', leafLight: '#58B968', coconut: '#613E24',
            coral: '#E58A52', brass: '#CCA04A', glow: '#4DE8FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.lagoon_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.62 * S,
        rPlinthRim: 1.72 * S,
        plinthH: 0.28 * S,
        rimH: 0.10 * S,
        trunkH: trunkHeight * S,
        rTrunkBase: 0.26 * S,
        rTrunkTop: 0.13 * S,
        leanX: 0.56 * S,
        leanZ: 0.26 * S,
        ringCount: Math.max(6, Math.round(trunkHeight * 1.6)),
        frondCount,
        frondLen: 2.12 * S,
        innerFrondLen: 1.48 * S,
        rCoconut: 0.135 * S,
        postX: -0.82 * S,
        postZ: 0.54 * S,
        postH: 1.56 * S
    });

    const matSand = makeMat('mat_palm_sand', 'stone_mineral', { color: pal.sand, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matStone = makeMat('mat_palm_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matBark = makeMat('mat_palm_bark', 'wood_natural', { color: pal.bark, roughness: 0.86, metalness: 0.02, microKind: 'bark' });
    const matBarkDark = makeMat('mat_palm_bark_dark', 'wood_natural', { color: pal.barkDark, roughness: 0.82, metalness: 0.02, microKind: 'bark' });
    const matLeafMain = makeMat('mat_palm_leaf_main', 'primary_surface', { color: pal.leafMain, roughness: 0.46, metalness: 0.04 });
    const matLeafLight = makeMat('mat_palm_leaf_light', 'secondary_trim', { color: pal.leafLight, roughness: 0.42, metalness: 0.04 });
    const matCoconut = makeMat('mat_palm_coconut', 'organic_skin', { color: pal.coconut, roughness: 0.56, metalness: 0.03 });
    const matCoral = makeMat('mat_palm_coral', 'cloth_accent', { color: pal.coral, roughness: 0.50, metalness: 0.03 });
    const matBrass = makeMat('mat_palm_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_palm_iron', 'metal_hardware', { color: '#3B424C', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86 });
    const matGlow = makeMat('mat_palm_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const fernTex = makeFoliageAlphaTexture('fern_frond', { size: 256, baseColor: pal.leafMain, tipColor: pal.leafLight });
    const matFern = makeMat('mat_palm_understory_fern', 'primary_surface', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35, side: THREE.DoubleSide,
        depthWrite: true, roughness: 0.72, metalness: 0.02, aoBottom: 0.48
    });

    const compassDecalMat = makeCanvasDecal('mat_palm_compass_sign', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: pal.barkDark, primaryColor: '#F3D28A', accentColor: pal.coral
        });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.14 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.lagoon_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_palm_sand) matByName.mat_palm_sand.color.set(p.sand);
        if (matByName.mat_palm_stone) matByName.mat_palm_stone.color.set(p.stone);
        if (matByName.mat_palm_bark) matByName.mat_palm_bark.color.set(p.bark);
        if (matByName.mat_palm_bark_dark) matByName.mat_palm_bark_dark.color.set(p.barkDark);
        if (matByName.mat_palm_leaf_main) matByName.mat_palm_leaf_main.color.set(p.leafMain);
        if (matByName.mat_palm_leaf_light) matByName.mat_palm_leaf_light.color.set(p.leafLight);
        if (matByName.mat_palm_coconut) matByName.mat_palm_coconut.color.set(p.coconut);
        if (matByName.mat_palm_coral) matByName.mat_palm_coral.color.set(p.coral);
        if (matByName.mat_palm_brass) matByName.mat_palm_brass.color.set(p.brass);
        if (matByName.mat_palm_lantern_glow) {
            matByName.mat_palm_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_palm_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_palm_lantern_glow, g, 1.55);
        }
    });

    // ---- 1. Island Sand Mound Plinth & Beach Details ----
    const rimPts = [
        [0, 0], [L.rPlinthRim * 0.96, 0], [L.rPlinthRim, L.rimH * 0.42],
        [L.rPlinthRim * 0.96, L.rimH], [0, L.rimH]
    ];
    const plinthRim = makeMesh('palm_plinth_rim', makeLatheProfile(rimPts, lodSeg(24, 16)), matStone);
    animGroup.add(plinthRim);

    const moundPts = [
        [0, 0.01 * S], [L.rPlinth, 0.01 * S], [L.rPlinth * 0.98, L.plinthH * 0.42],
        [L.rPlinth * 0.78, L.plinthH * 0.84], [L.rPlinth * 0.36, L.plinthH * 0.98], [0, L.plinthH]
    ];
    const plinthMound = markNamedPart(makeMesh('palm_sand_plinth', makeLatheProfile(moundPts, lodSeg(28, 18)), matSand));
    animGroup.add(plinthMound);

    const evalPlinthSurfaceY = (x, z) => {
        const dRatio = Math.min(1, Math.hypot(x, z) / L.rPlinth);
        return L.plinthH * (1 - 0.58 * dRatio * dRatio);
    };

    const rockConfigs = [
        { name: 'palm_beach_rock_1', x: 0.78 * S, z: 0.46 * S, r: 0.26 * S, sx: 1.35, sy: 0.68, sz: 1.05, ry: 0.4 },
        { name: 'palm_beach_rock_2', x: 0.54 * S, z: -0.78 * S, r: 0.22 * S, sx: 1.20, sy: 0.62, sz: 1.15, ry: 1.3 },
        { name: 'palm_beach_rock_3', x: -0.68 * S, z: -0.56 * S, r: 0.19 * S, sx: 1.15, sy: 0.66, sz: 0.95, ry: 2.1 }
    ];
    for (const rc of rockConfigs) {
        const rGeo = makeSmoothBlob(rc.r, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.12, scaleX: rc.sx, scaleY: rc.sy, scaleZ: rc.sz, seed: Math.round(rc.r * 1000) });
        const rock = makeMesh(rc.name, rGeo, matStone);
        const surfY = evalPlinthSurfaceY(rc.x, rc.z);
        rock.position.set(rc.x, Math.max(rc.r * rc.sy + 0.01 * S, surfY + rc.r * rc.sy * 0.38), rc.z);
        rock.rotation.y = rc.ry;
        animGroup.add(rock);
    }

    // Grounded understory ferns around trunk base
    const fernPositions = [
        [0.42 * S, 0.34 * S, 0.3],
        [-0.46 * S, 0.24 * S, 1.8],
        [0.18 * S, -0.48 * S, 3.4],
        [-0.32 * S, -0.38 * S, 4.9]
    ];
    for (let i = 0; i < fernPositions.length; i++) {
        const [fx, fz, fry] = fernPositions[i];
        const clump = makeGroundFoliageClump(`palm_understory_fern_${i + 1}`, matFern, {
            blades: 6, width: 0.24 * S, height: 0.48 * S, tiltDeg: 38
        });
        clump.position.set(fx, evalPlinthSurfaceY(fx, fz) - 0.02 * S, fz);
        clump.rotation.y = fry;
        animGroup.add(clump);
    }

    // Stylized vinyl starfish accent on front sand
    const starX = 0.34 * S, starZ = 0.92 * S;
    const starY = evalPlinthSurfaceY(starX, starZ) + 0.02 * S;
    const starArmGeo = makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 0.55, scaleY: 0.36, scaleZ: 1.85 });
    const starGroup = markNamedPart(makeMesh('palm_beach_starfish', makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.0, scaleY: 0.42, scaleZ: 1.0 }), matCoral));
    starGroup.position.set(starX, starY, starZ);
    starGroup.rotation.x = 0.14;
    animGroup.add(starGroup);
    for (let a = 0; a < 5; a++) {
        const ang = (a / 5) * Math.PI * 2 + 0.2;
        const arm = makeMesh(`palm_starfish_arm_${a + 1}`, starArmGeo, matCoral);
        arm.position.set(Math.sin(ang) * 0.075 * S, 0, Math.cos(ang) * 0.075 * S);
        arm.rotation.y = ang;
        starGroup.add(arm);
    }
    starArmGeo.dispose();

    // ---- 2. Curved Segmented Palm Trunk & Flared Roots ----
    const evalTrunkPoint = (t) => {
        const sCurve = Math.sin(t * Math.PI * 0.82);
        const archSweep = t * t;
        const x = L.leanX * (0.68 * archSweep + 0.32 * sCurve);
        const y = (L.plinthH - 0.06 * S) + L.trunkH * t;
        const z = L.leanZ * (0.72 * archSweep + 0.28 * Math.sin(t * Math.PI));
        return [x, y, z];
    };
    const evalTrunkRadius = (t) => {
        const flare = Math.pow(Math.max(0, 1 - t / 0.22), 2) * L.rTrunkBase * 0.58;
        return L.rTrunkBase * (1 - t) + L.rTrunkTop * t + flare;
    };

    const trunkPts = [];
    const trunkRadii = [];
    const spineSamples = 12;
    for (let i = 0; i <= spineSamples; i++) {
        const t = i / spineSamples;
        trunkPts.push(evalTrunkPoint(t));
        trunkRadii.push(evalTrunkRadius(t));
    }
    const trunkCore = markNamedPart(makeMesh('palm_trunk_core', makeTaperedTube(trunkPts, trunkRadii, lodSeg(18, 12), lodSeg(12, 8), { capEnds: true }), matBark));
    animGroup.add(trunkCore);

    // Flared root buttresses anchoring trunk into sand mound
    for (let r = 0; r < 4; r++) {
        const ang = (r / 4) * Math.PI * 2 + 0.38;
        const pTop = evalTrunkPoint(0.13);
        const rOut = 0.56 * S;
        const rMid = 0.30 * S;
        const ex = Math.cos(ang) * rOut;
        const ez = Math.sin(ang) * rOut;
        const rootPts = [
            [pTop[0] + Math.cos(ang) * 0.06 * S, pTop[1], pTop[2] + Math.sin(ang) * 0.06 * S],
            [Math.cos(ang) * rMid, L.plinthH + 0.16 * S, Math.sin(ang) * rMid],
            [ex, evalPlinthSurfaceY(ex, ez) - 0.04 * S, ez]
        ];
        const rootMesh = makeMesh(`palm_root_${r + 1}`, makeTaperedTube(rootPts, [0.135 * S, 0.105 * S, 0.055 * S], 8, 8, { capEnds: true }), matBarkDark);
        animGroup.add(rootMesh);
    }

    // Stacked chunky vinyl bark collar rings along curved trunk
    const upVec = new THREE.Vector3(0, 1, 0);
    const tmpTan = new THREE.Vector3();
    const tmpQuat = new THREE.Quaternion();
    for (let i = 0; i < L.ringCount; i++) {
        const t0 = 0.12 + (i / L.ringCount) * 0.78;
        const t1 = Math.min(0.96, t0 + 0.05);
        const p0 = evalTrunkPoint(t0);
        const p1 = evalTrunkPoint(t1);
        const rLoc = evalTrunkRadius(t0);
        const segH = (L.trunkH / L.ringCount) * 0.76;

        const collarPts = [
            [0, -segH * 0.5],
            [rLoc * 0.96, -segH * 0.5],
            [rLoc * 1.16, -segH * 0.14],
            [rLoc * 1.08, segH * 0.42],
            [rLoc * 0.92, segH * 0.5],
            [0, segH * 0.5]
        ];
        const collarMat = (i % 2 === 0) ? matBarkDark : matBark;
        const collar = makeMesh(`palm_trunk_ring_${i + 1}`, makeLatheProfile(collarPts, lodSeg(12, 8)), collarMat);
        collar.position.set(p0[0], p0[1], p0[2]);
        tmpTan.set(p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]).normalize();
        tmpQuat.setFromUnitVectors(upVec, tmpTan);
        collar.quaternion.copy(tmpQuat);
        collar.rotateY((rand() - 0.5) * 0.3);
        collar.rotateZ((rand() - 0.5) * 0.05);
        animGroup.add(collar);
    }

    // ---- 3. Sway-Ready Canopy Pivot, Crownshaft & 3D Sculpted Fronds ----
    const crownPos = evalTrunkPoint(1.0);
    const canopyPivot = mountPivotAtLocal('canopy_pivot', animGroup, crownPos, {
        role: 'foliage_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-8, 8], z: [-8, 8] },
        idleMotion: { swayAmpDeg: 3.5, swayHz: 0.45 }
    });

    const crownPts = [
        [0, -0.18 * S], [L.rTrunkTop * 1.05, -0.18 * S], [L.rTrunkTop * 1.48, -0.02 * S],
        [L.rTrunkTop * 1.62, 0.14 * S], [L.rTrunkTop * 1.15, 0.28 * S], [0, 0.30 * S]
    ];
    const crownHub = markNamedPart(makeMesh('palm_crown_hub', makeLatheProfile(crownPts, lodSeg(14, 10)), matBarkDark));
    canopyPivot.add(crownHub);

    // Closed V-trough vinyl frond cross-section (thick sculpted 3D blade)
    const frondProfile = [
        [0.0, 0.045],
        [0.24, 0.032],
        [0.50, -0.022],
        [0.24, -0.012],
        [0.0, -0.024],
        [-0.24, -0.012],
        [-0.50, -0.022],
        [-0.24, 0.032]
    ];

    const buildFrond = (name, azRad, len, liftH, droopH, maxWidth, matBlade, matStem, pitchBias) => {
        const pathPts = [];
        const stemPts = [];
        const stemRadii = [];
        const segs = 8;
        for (let k = 0; k <= segs; k++) {
            const u = k / segs;
            const rDist = 0.06 * S + u * len;
            const yArch = (0.14 * S) + Math.sin(u * Math.PI * 0.78) * liftH - Math.pow(u, 2.25) * droopH + u * pitchBias;
            const px = Math.sin(azRad) * rDist;
            const pz = Math.cos(azRad) * rDist;
            pathPts.push([px, yArch, pz]);
            stemPts.push([px, yArch - 0.015 * S, pz]);
            stemRadii.push((0.044 * (1 - u * 0.78)) * S);
        }

        const stations = [
            { t: 0.0, profile: frondProfile, scaleX: maxWidth * 0.22, scaleY: 0.55 * S },
            { t: 0.18, profile: frondProfile, scaleX: maxWidth * 0.78, scaleY: 0.92 * S },
            { t: 0.45, profile: frondProfile, scaleX: maxWidth * 1.06, scaleY: 1.00 * S },
            { t: 0.72, profile: frondProfile, scaleX: maxWidth * 0.78, scaleY: 0.84 * S },
            { t: 0.90, profile: frondProfile, scaleX: maxWidth * 0.36, scaleY: 0.58 * S },
            { t: 1.0, profile: frondProfile, scaleX: maxWidth * 0.08, scaleY: 0.32 * S }
        ];

        const bladeGeo = makeLoftSurface(pathPts, stations, {
            tubularSeg: lodSeg(14, 10),
            radialSeg: 8,
            normalHint: [Math.cos(azRad), 0, -Math.sin(azRad)],
            binormalHint: [0, 1, 0],
            smoothStep: true,
            smoothCapNormals: true
        });
        const blade = makeMesh(name, bladeGeo, matBlade);
        canopyPivot.add(blade);

        const stem = makeMesh(`${name}_rachis`, makeTaperedTube(stemPts, stemRadii, lodSeg(10, 8), 6, { capEnds: true }), matStem);
        canopyPivot.add(stem);
        return blade;
    };

    // Primary outer ring of lush arching fronds
    for (let f = 0; f < L.frondCount; f++) {
        const az = (f / L.frondCount) * Math.PI * 2 + 0.28 + (rand() - 0.5) * 0.14;
        const lenJitter = L.frondLen * (0.94 + rand() * 0.12);
        const lift = (0.68 + rand() * 0.14) * S;
        const droop = (1.18 + rand() * 0.18) * S;
        const matBlade = (f % 3 === 0) ? matLeafLight : matLeafMain;
        const mesh = buildFrond(`palm_frond_outer_${f + 1}`, az, lenJitter, lift, droop, 0.56 * S, matBlade, matBark, 0);
        if (f === 0) markNamedPart(mesh);
    }

    // Inner upper crown fronds for full top-down and 3/4 silhouette
    const innerCount = 4;
    for (let f = 0; f < innerCount; f++) {
        const az = (f / innerCount) * Math.PI * 2 + 0.72 + (rand() - 0.5) * 0.16;
        const lenJitter = L.innerFrondLen * (0.92 + rand() * 0.14);
        buildFrond(`palm_frond_inner_${f + 1}`, az, lenJitter, 0.78 * S, 0.74 * S, 0.44 * S, matLeafLight, matLeafMain, 0.22 * S);
    }

    // ---- 4. Hero Asymmetric Accents: Coconuts & Driftwood Tiki Lantern ----
    if (hasCoconutsAndTikiLantern) {
        const cocoGeo = makeSmoothBlob(L.rCoconut, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.04, scaleX: 0.94, scaleY: 1.16, scaleZ: 0.94 });
        const cocoCount = 4;
        for (let c = 0; c < cocoCount; c++) {
            const ang = (c / cocoCount) * Math.PI * 2 + 0.45;
            const coco = makeMesh(`palm_coconut_${c + 1}`, cocoGeo, matCoconut);
            coco.position.set(Math.cos(ang) * 0.17 * S, -0.08 * S - (c % 2) * 0.04 * S, Math.sin(ang) * 0.17 * S);
            coco.rotation.set((rand() - 0.5) * 0.25, ang, (rand() - 0.5) * 0.25);
            if (c === 0) markNamedPart(coco);
            canopyPivot.add(coco);
        }

        // 2 fallen coconuts nestled on the beach sand
        for (const [ci, cx, cz, rx, rz] of [
            [1, 0.42 * S, 0.62 * S, 0.85, 0.3],
            [2, -0.36 * S, 0.72 * S, 1.15, -0.5]
        ]) {
            const gCoco = makeMesh(`palm_ground_coconut_${ci}`, cocoGeo, matCoconut);
            gCoco.position.set(cx, evalPlinthSurfaceY(cx, cz) + L.rCoconut * 0.72, cz);
            gCoco.rotation.set(rx, ci * 1.1, rz);
            animGroup.add(gCoco);
        }
        cocoGeo.dispose();

        // Asymmetric driftwood tiki lantern post clamped strictly inside plinth radius
        const postBaseY = evalPlinthSurfaceY(L.postX, L.postZ) - 0.05 * S;
        const postPts = [
            [L.postX, postBaseY, L.postZ],
            [L.postX - 0.04 * S, postBaseY + L.postH * 0.52, L.postZ + 0.03 * S],
            [L.postX + 0.02 * S, postBaseY + L.postH, L.postZ + 0.06 * S]
        ];
        const postMesh = markNamedPart(makeMesh('palm_tiki_post', makeTaperedTube(postPts, [0.072 * S, 0.058 * S, 0.048 * S], 8, 8, { capEnds: true }), matBarkDark));
        animGroup.add(postMesh);

        const armY = postBaseY + L.postH - 0.12 * S;
        const armTipX = L.postX + 0.38 * S;
        const armTipZ = L.postZ + 0.16 * S;
        makeStrutBetween('tiki_lantern_arm', [L.postX, armY, L.postZ + 0.05 * S], [armTipX, armY + 0.04 * S, armTipZ], 0.028 * S, matBark, { parent: animGroup, embed: 0.025 * S });
        makeStrutBetween('tiki_lantern_brace', [L.postX, armY - 0.24 * S, L.postZ + 0.04 * S], [L.postX + 0.20 * S, armY + 0.01 * S, L.postZ + 0.11 * S], 0.022 * S, matBark, { parent: animGroup, embed: 0.025 * S });

        // Physical hanging chain bridging arm tip to lantern cap
        const lantX = armTipX - 0.04 * S;
        const lantZ = armTipZ - 0.01 * S;
        const lantTopY = armY - 0.14 * S;
        makeStrutBetween('tiki_lantern_chain', [lantX, armY + 0.03 * S, lantZ], [lantX, lantTopY + 0.02 * S, lantZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const capPts = [[0, 0], [0.145 * S, 0], [0.125 * S, 0.055 * S], [0.045 * S, 0.10 * S], [0, 0.11 * S]];
        const lantCap = makeMesh('tiki_lantern_cap', makeLatheProfile(capPts, 10), matBrass);
        lantCap.position.set(lantX, lantTopY - 0.06 * S, lantZ);
        animGroup.add(lantCap);

        const lantCore = markNamedPart(makeMesh('tiki_lantern_core', makeRoundedBox(0.15 * S, 0.20 * S, 0.15 * S, 0.03 * S, 2, 2.5), matGlow, false));
        lantCore.position.set(lantX, lantTopY - 0.16 * S, lantZ);
        animGroup.add(lantCore);

        const lantBase = makeMesh('tiki_lantern_base', bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.055 * S, 0.19 * S, 0.018 * S, 2, 2.5)), matBrass);
        lantBase.position.set(lantX, lantTopY - 0.275 * S, lantZ);
        animGroup.add(lantBase);

        for (const [si, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
            const bar = makeMesh(`tiki_lantern_bar_${si}`, makeRoundedBox(0.018 * S, 0.22 * S, 0.018 * S, 0.004 * S, 1, 2.4), matIron);
            bar.position.set(lantX + sx * 0.078 * S, lantTopY - 0.16 * S, lantZ + sz * 0.078 * S);
            animGroup.add(bar);
        }

        // Carved wooden trail plaque on tiki post with 512px maritime compass decal
        const signBoard = makeMesh('tiki_post_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.28 * S, 0.055 * S, 0.016 * S, 2, 2.5)), matBark);
        signBoard.position.set(L.postX - 0.01 * S, postBaseY + L.postH * 0.56, L.postZ + 0.085 * S);
        animGroup.add(signBoard);
        mountSurfaceDecal('tiki_compass_decal', signBoard, compassDecalMat, [0.24 * S, 0.24 * S], {
            face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
        });

        // Localized glowing tropical flower buds nestled in understory for night ambience
        const budGeo = makeSmoothBlob(0.048 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.1, scaleY: 0.85, scaleZ: 1.1 });
        for (const [bi, bx, bz] of [[1, 0.44 * S, 0.36 * S], [2, -0.44 * S, 0.28 * S], [3, 0.16 * S, -0.46 * S]]) {
            const bud = makeMesh(`palm_hibiscus_bud_${bi}`, budGeo, matGlow, false);
            bud.position.set(bx, evalPlinthSurfaceY(bx, bz) + 0.24 * S, bz);
            animGroup.add(bud);
        }
        budGeo.dispose();
    }

    // ---- 5. Standard Sockets & Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.68], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', canopyPivot, [0, 0.30 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(plinthMound, { name: 'col_palm_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(trunkCore, { name: 'col_palm_trunk', type: 'capsule', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(canopyPivot, { name: 'col_palm_canopy', type: 'sphere', parentNode: canopyPivot, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}