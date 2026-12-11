// Asset: brain_coral_dome | Pack: underwater | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi brain coral reef dome with meandering corallite ridges,
// recessed limestone plinth, optional tube sponges/anemones/kelp, and night bioluminescence.

export const meta = {
    id: 'brain_coral_dome',
    name: 'Brain Coral Dome',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['underwater_reef', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['coral', 'brain_coral', 'reef', 'underwater', 'ocean', 'nature', 'bioluminescent', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunset_reef', options: ['sunset_reef', 'jade_lagoon', 'violet_abyss'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        domeWidth: { type: 'number', group: 'proportion', default: 1.25, min: 0.95, max: 1.55, step: 0.05 },
        ridgeDensity: { type: 'number', group: 'structure', default: 7, min: 5, max: 9, step: 2 },
        hasSatelliteAnemones: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sunset Brain Reef',
            values: { colorway: 'sunset_reef', accentColor: '', domeWidth: 1.25, ridgeDensity: 7, hasSatelliteAnemones: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Coral Mound',
            values: { colorway: 'sunset_reef', accentColor: '', domeWidth: 0.95, ridgeDensity: 5, hasSatelliteAnemones: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Ancient Lagoon Colony',
            values: { colorway: 'jade_lagoon', accentColor: '', domeWidth: 1.55, ridgeDensity: 9, hasSatelliteAnemones: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Bioluminescent Abyss',
            values: { colorway: 'violet_abyss', accentColor: '#00E5FF', domeWidth: 1.30, ridgeDensity: 7, hasSatelliteAnemones: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Jade Boulder Reef',
            values: { colorway: 'jade_lagoon', accentColor: '#FF9E2C', domeWidth: 1.40, ridgeDensity: 9, hasSatelliteAnemones: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['staghorn_coral_cluster', 'giant_clam_pearl_bed', 'kelp_forest_arch', 'sea_anemone_rock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeImplicitBlob, makeSmoothBlob, makeTaperedTube,
        makeLatheProfile, makeSubdividedSheet,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunset_reef', 'jade_lagoon', 'violet_abyss'], 'sunset_reef');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const domeWidth = clamp(options.domeWidth, 0.95, 1.55, 1.25);
    const ridgeDensity = clampInt(options.ridgeDensity, 5, 9, 7);
    const hasSatelliteAnemones = options.hasSatelliteAnemones !== undefined ? Boolean(options.hasSatelliteAnemones) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, domeWidth, ridgeDensity, hasSatelliteAnemones, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        sunset_reef: {
            ridge: '#E8735A',
            valley: '#8A3B3D',
            stone: '#7C858D',
            sponge: '#F2A949',
            kelp: '#2E8B6E',
            barnacle: '#E5DCCB',
            glow: '#4BF2D8'
        },
        jade_lagoon: {
            ridge: '#5CC49A',
            valley: '#28645B',
            stone: '#77838A',
            sponge: '#E88266',
            kelp: '#3D9C5A',
            barnacle: '#ECE4D2',
            glow: '#FFB84D'
        },
        violet_abyss: {
            ridge: '#9D6CE0',
            valley: '#482B78',
            stone: '#5E667A',
            sponge: '#F26B9E',
            kelp: '#2C7DA0',
            barnacle: '#D8D4E6',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sunset_reef;
    const glowHex = resolveHex(accentColor, pal.glow);

    const domeRx = domeWidth * 0.5 * S;
    const domeRy = domeWidth * 0.37 * S;
    const domeRz = domeWidth * 0.47 * S;
    const plinthH = 0.22 * S;
    const domeCenterY = plinthH * 0.64;

    const L = strictLayout({
        S,
        domeWidth: domeWidth * S,
        domeRx,
        domeRy,
        domeRz,
        plinthH,
        plinthRx: domeRx * 1.24,
        plinthRz: domeRz * 1.22,
        domeCenterY,
        rRidge: 0.056 * S,
        rBud: domeRx * 0.42,
        budX: domeRx * 0.78,
        budY: domeCenterY + domeRy * 0.14,
        budZ: domeRz * 0.46,
        ridgeDensity,
        hasSatelliteAnemones
    });

    const matStone = makeMat('mat_reef_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.90,
        metalness: 0.02,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoBottom: 0.58,
        aoTop: 1.0
    });
    const matValley = makeMat('mat_coral_valley', 'organic_skin', {
        color: pal.valley,
        roughness: 0.70,
        metalness: 0.02,
        microKind: 'cork',
        aoMode: 'warm',
        aoBottom: 0.54,
        aoTop: 1.0
    });
    const matRidge = makeMat('mat_coral_ridge', 'primary_surface', {
        color: pal.ridge,
        roughness: 0.44,
        metalness: 0.04,
        microKind: 'scales',
        aoMode: 'warm',
        aoBottom: 0.68,
        aoTop: 1.02
    });
    const matSponge = makeMat('mat_reef_sponge', 'secondary_trim', {
        color: pal.sponge,
        roughness: 0.48,
        metalness: 0.04,
        microKind: 'hide_wrinkle',
        aoMode: 'warm',
        aoBottom: 0.66,
        aoTop: 1.02
    });
    const matKelp = makeMat('mat_reef_kelp', 'cloth_accent', {
        color: pal.kelp,
        roughness: 0.42,
        metalness: 0.02,
        microKind: 'cloth_fold',
        aoBottom: 0.62,
        aoTop: 1.04
    });
    const matBarnacle = makeMat('mat_reef_barnacle', 'stone_mineral', {
        color: pal.barnacle,
        roughness: 0.36,
        metalness: 0.06,
        microKind: 'horn_bone'
    });
    const matPolypGlow = makeMat('mat_polyp_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.10,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunset_reef;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_reef_stone) matByName.mat_reef_stone.color.set(p.stone);
        if (matByName.mat_coral_valley) matByName.mat_coral_valley.color.set(p.valley);
        if (matByName.mat_coral_ridge) matByName.mat_coral_ridge.color.set(p.ridge);
        if (matByName.mat_reef_sponge) matByName.mat_reef_sponge.color.set(p.sponge);
        if (matByName.mat_reef_kelp) matByName.mat_reef_kelp.color.set(p.kelp);
        if (matByName.mat_reef_barnacle) matByName.mat_reef_barnacle.color.set(p.barnacle);
        if (matByName.mat_polyp_glow) {
            matByName.mat_polyp_glow.color.set(g);
            setDayEmissive(matByName.mat_polyp_glow, g, 0.18);
            setNightEmissive(matByName.mat_polyp_glow, g, 1.55);
        }
    });

    const evalDomePoint = (theta, phi, offset = 0) => {
        const cp = Math.cos(phi);
        const sp = Math.sin(phi);
        const ct = Math.cos(theta);
        const st = Math.sin(theta);
        return [
            (L.domeRx + offset) * cp * ct,
            L.domeCenterY + (L.domeRy + offset) * sp,
            (L.domeRz + offset) * cp * st
        ];
    };

    // 1. Primary Limestone Reef Plinth (organic multi-lobe seabed mound)
    const plinthGeo = makeImplicitBlob([
        { op: 'add', pos: [0, L.plinthH * 0.48, 0], rx: L.plinthRx, ry: L.plinthH * 0.56, rz: L.plinthRz },
        { op: 'add', pos: [L.plinthRx * 0.44, L.plinthH * 0.42, L.plinthRz * 0.24], rx: L.plinthRx * 0.56, ry: L.plinthH * 0.48, rz: L.plinthRz * 0.54 },
        { op: 'add', pos: [-L.plinthRx * 0.48, L.plinthH * 0.40, -L.plinthRz * 0.18], rx: L.plinthRx * 0.52, ry: L.plinthH * 0.46, rz: L.plinthRz * 0.52 },
        { op: 'sub', pos: [-L.plinthRx * 0.62, L.plinthH * 0.85, L.plinthRz * 0.55], r: L.plinthH * 0.72 }
    ], { resolution: lodSeg(20, 14), blend: 0.16 * S, noiseAmp: 0.016 * S, noiseFreq: 3.2, creaseAO: 0.28, seed: 101 });
    const reefPlinth = markNamedPart(makeMesh('coral_reef_plinth', plinthGeo, matStone));
    animGroup.add(reefPlinth);

    // 2. Primary Brain Coral Core Dome (organic bulbous valley substrate)
    const coreGeo = makeImplicitBlob([
        { op: 'add', pos: [0, L.domeCenterY + L.domeRy * 0.02, 0], rx: L.domeRx * 0.99, ry: L.domeRy * 0.99, rz: L.domeRz * 0.99 },
        { op: 'add', pos: [-L.domeRx * 0.34, L.domeCenterY + L.domeRy * 0.12, -L.domeRz * 0.22], rx: L.domeRx * 0.56, ry: L.domeRy * 0.64, rz: L.domeRz * 0.56 },
        { op: 'add', pos: [L.domeRx * 0.28, L.domeCenterY + L.domeRy * 0.18, L.domeRz * 0.18], rx: L.domeRx * 0.54, ry: L.domeRy * 0.62, rz: L.domeRz * 0.54 },
        { op: 'sub', pos: [0, L.domeCenterY - L.domeRy * 0.86, 0], rx: L.domeRx * 1.35, ry: L.domeRy * 0.52, rz: L.domeRz * 1.35 }
    ], { resolution: lodSeg(24, 16), blend: 0.14 * S, noiseAmp: 0.014 * S, noiseFreq: 4.5, creaseAO: 0.36, seed: 202 });
    const coralCore = markNamedPart(makeMesh('brain_coral_core', coreGeo, matValley));
    animGroup.add(coralCore);

    // 3. Signature Meandering Brain Coral Ridges (front, back, flanks, and crown)
    const ridgeTubSeg = lodSeg(24, 14);
    const ridgeRadSeg = lodSeg(7, 5);
    const polypGeo = makeSmoothBlob(0.023 * S, { wSeg: 8, hSeg: 6, amp: 0.08, seed: 303 });
    let polypIdx = 0;

    for (let i = 0; i < L.ridgeDensity; i++) {
        const thetaCenter = (i / L.ridgeDensity) * Math.PI * 2 + 0.18;
        const pts = [];
        const radii = [];
        const samples = 18;
        const waveFreq = 3.2 + (i % 3) * 0.65;
        const waveAmp = 0.16 + (i % 2) * 0.04;
        const phase = i * 1.37;

        for (let k = 0; k <= samples; k++) {
            const u = k / samples;
            const phi = 0.06 * Math.PI + u * 0.39 * Math.PI;
            const meander = Math.sin(u * Math.PI * waveFreq + phase) * waveAmp * (1.0 - 0.35 * u);
            const theta = thetaCenter + meander;
            pts.push(evalDomePoint(theta, phi, -0.008 * S));
            const endTaper = Math.sin(Math.min(1, Math.max(0, u)) * Math.PI);
            radii.push(L.rRidge * (0.58 + 0.46 * Math.pow(endTaper, 0.35)));
        }

        const ridgeGeo = makeTaperedTube(pts, radii, ridgeTubSeg, ridgeRadSeg, {
            profile: 'round',
            capEnds: true
        });
        const ridgeMesh = markNamedPart(makeMesh(`coral_ridge_${i + 1}`, ridgeGeo, matRidge));
        animGroup.add(ridgeMesh);

        // Nestle glowing bioluminescent polyp pearls in the valley between adjacent ridges
        for (const uVal of [0.30, 0.68]) {
            polypIdx++;
            const phiP = 0.06 * Math.PI + uVal * 0.39 * Math.PI;
            const thetaP = thetaCenter + (Math.PI / L.ridgeDensity) + Math.sin(uVal * Math.PI * 2.5 + i) * 0.06;
            const pPos = evalDomePoint(thetaP, phiP, 0.005 * S);
            const pMesh = makeMesh(`coral_polyp_${polypIdx}`, polypGeo, matPolypGlow, false);
            pMesh.position.set(pPos[0], pPos[1], pPos[2]);
            animGroup.add(pMesh);
        }
    }

    // 4. Crown Labyrinth Folds (rich top-down brain coral signature)
    for (let c = 0; c < 3; c++) {
        const baseAng = (c / 3) * Math.PI * 2 + 0.45;
        const cPts = [];
        const cRads = [];
        for (let k = 0; k <= 12; k++) {
            const u = k / 12;
            const phi = (0.37 + 0.095 * Math.sin(u * Math.PI)) * Math.PI;
            const theta = baseAng + (u - 0.5) * 1.45 + Math.sin(u * Math.PI * 2.4 + c) * 0.18;
            cPts.push(evalDomePoint(theta, phi, -0.006 * S));
            const taper = Math.sin(u * Math.PI);
            cRads.push(L.rRidge * (0.55 + 0.45 * Math.pow(taper, 0.35)));
        }
        const crownGeo = makeTaperedTube(cPts, cRads, lodSeg(16, 10), ridgeRadSeg, { profile: 'round', capEnds: true });
        const crownMesh = markNamedPart(makeMesh(`coral_crown_fold_${c + 1}`, crownGeo, matRidge));
        animGroup.add(crownMesh);
    }

    // 5. Asymmetric Secondary Coral Colony Bud (+X / +Z flank)
    const budCoreGeo = makeSmoothBlob(L.rBud, { wSeg: 14, hSeg: 10, amp: 0.07, scaleX: 1.08, scaleY: 0.88, scaleZ: 1.02, seed: 404 });
    const budCore = markNamedPart(makeMesh('coral_side_bud', budCoreGeo, matValley));
    budCore.position.set(L.budX, L.budY, L.budZ);
    animGroup.add(budCore);

    for (let b = 0; b < 3; b++) {
        const bAng = b * 2.09 + 0.3;
        const bPts = [];
        const bRads = [];
        for (let k = 0; k <= 10; k++) {
            const u = k / 10;
            const phi = 0.08 * Math.PI + u * 0.36 * Math.PI;
            const theta = bAng + Math.sin(u * Math.PI * 2.5 + b) * 0.24;
            const rEff = L.rBud - 0.005 * S;
            bPts.push([
                L.budX + rEff * 1.06 * Math.cos(phi) * Math.cos(theta),
                L.budY + rEff * 0.86 * Math.sin(phi),
                L.budZ + rEff * 1.00 * Math.cos(phi) * Math.sin(theta)
            ]);
            bRads.push(L.rRidge * 0.66 * (0.55 + 0.45 * Math.sin(u * Math.PI)));
        }
        const budRidgeGeo = makeTaperedTube(bPts, bRads, lodSeg(14, 8), lodSeg(6, 5), { profile: 'round', capEnds: true });
        animGroup.add(makeMesh(`coral_bud_ridge_${b + 1}`, budRidgeGeo, matRidge));
    }

    // 6. Seabed Limestone Pebbles & Calcified Barnacles (embedded on plinth)
    const pebbleSpecs = [
        [L.plinthRx * 0.72, L.plinthH * 0.42, -L.plinthRz * 0.42, 0.14 * S],
        [-L.plinthRx * 0.74, L.plinthH * 0.38, L.plinthRz * 0.34, 0.13 * S],
        [L.plinthRx * 0.22, L.plinthH * 0.36, L.plinthRz * 0.80, 0.11 * S],
        [-L.plinthRx * 0.28, L.plinthH * 0.40, -L.plinthRz * 0.76, 0.15 * S]
    ];
    for (let p = 0; p < pebbleSpecs.length; p++) {
        const [px, py, pz, rPebble] = pebbleSpecs[p];
        const pGeo = makeSmoothBlob(rPebble, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.68, scaleZ: 1.08, seed: 500 + p * 17 });
        const pebble = makeMesh(`reef_pebble_${p + 1}`, pGeo, matStone);
        pebble.position.set(px, py, pz);
        pebble.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        animGroup.add(pebble);
    }

    const rBarnBase = 0.052 * S;
    const hBarn = 0.058 * S;
    const barnacleGeo = makeLatheProfile([
        [0, 0],
        [rBarnBase, 0],
        [rBarnBase * 0.94, hBarn * 0.38],
        [rBarnBase * 0.62, hBarn],
        [rBarnBase * 0.44, hBarn],
        [rBarnBase * 0.36, hBarn * 0.62],
        [0, hBarn * 0.58]
    ], lodSeg(10, 8));
    const barnacleSpots = [
        [L.domeRx * 0.88, L.plinthH * 0.72, -L.domeRz * 0.12, 0.18, 0.4, -0.22],
        [L.domeRx * 0.76, L.plinthH * 0.76, -L.domeRz * 0.24, 0.12, 1.2, -0.18],
        [-L.domeRx * 0.52, L.plinthH * 0.70, L.domeRz * 0.76, 0.24, -0.5, 0.15],
        [-L.domeRx * 0.16, L.plinthH * 0.66, -L.domeRz * 0.86, -0.20, 2.1, 0.10]
    ];
    for (let bi = 0; bi < barnacleSpots.length; bi++) {
        const [bx, by, bz, rx, ry, rz] = barnacleSpots[bi];
        const bMesh = makeMesh(`reef_barnacle_${bi + 1}`, barnacleGeo, matBarnacle);
        bMesh.position.set(bx, by, bz);
        bMesh.rotation.set(rx, ry, rz);
        animGroup.add(bMesh);
    }
    barnacleGeo.dispose();

    // 7. Optional Satellite Reef Ecosystem: Tube Sponges, Sea Anemone & Kelp Fronds
    const satelliteNodes = [];
    if (L.hasSatelliteAnemones) {
        // 7A. Three Asymmetric Tube Sponges on -X / +Z flank (watertight concave chalices)
        const spongeSpecs = [
            { x: -L.domeRx * 0.84, z: L.domeRz * 0.30, h: 0.44 * S, rBase: 0.068 * S, rTop: 0.098 * S, tiltX: 0.14, tiltZ: 0.20 },
            { x: -L.domeRx * 0.96, z: L.domeRz * 0.08, h: 0.31 * S, rBase: 0.054 * S, rTop: 0.078 * S, tiltX: -0.06, tiltZ: 0.28 },
            { x: -L.domeRx * 0.70, z: L.domeRz * 0.52, h: 0.25 * S, rBase: 0.048 * S, rTop: 0.070 * S, tiltX: 0.22, tiltZ: 0.12 }
        ];
        for (let si = 0; si < spongeSpecs.length; si++) {
            const sp = spongeSpecs[si];
            const spGeo = makeLatheProfile([
                [0, 0],
                [sp.rBase, 0],
                [sp.rBase * 1.12, sp.h * 0.28],
                [sp.rBase * 0.96, sp.h * 0.65],
                [sp.rTop, sp.h * 0.95],
                [sp.rTop * 0.88, sp.h],
                [sp.rTop * 0.62, sp.h * 0.94],
                [sp.rTop * 0.46, sp.h * 0.62],
                [0, sp.h * 0.58]
            ], lodSeg(12, 8));
            const spMesh = markNamedPart(makeMesh(`reef_tube_sponge_${si + 1}`, spGeo, matSponge));
            spMesh.position.set(sp.x, L.plinthH * 0.58, sp.z);
            spMesh.rotation.set(sp.tiltX, si * 0.9, sp.tiltZ);
            animGroup.add(spMesh);
            satelliteNodes.push(spMesh);

            const spGlow = makeMesh(`sponge_polyp_${si + 1}`, polypGeo, matPolypGlow, false);
            spGlow.position.set(0, sp.h * 0.72, 0);
            spMesh.add(spGlow);
        }

        // 7B. Sea Anemone Cluster on +X / -Z rear flank (enriches back-3/4 view)
        const anemX = L.domeRx * 0.58;
        const anemY = L.plinthH * 0.76;
        const anemZ = -L.domeRz * 0.66;
        const anemBaseGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.15, seed: 606 });
        const anemBase = markNamedPart(makeMesh('reef_anemone_base', anemBaseGeo, matSponge));
        anemBase.position.set(anemX, anemY, anemZ);
        animGroup.add(anemBase);
        satelliteNodes.push(anemBase);

        for (let ti = 0; ti < 6; ti++) {
            const ang = (ti / 6) * Math.PI * 2 + 0.25;
            const len = (0.16 + (ti % 2) * 0.05) * S;
            const spread = 0.075 * S;
            const tPts = [
                [anemX + Math.cos(ang) * 0.03 * S, anemY + 0.02 * S, anemZ + Math.sin(ang) * 0.03 * S],
                [anemX + Math.cos(ang) * spread * 0.75, anemY + len * 0.58, anemZ + Math.sin(ang) * spread * 0.75],
                [anemX + Math.cos(ang) * spread * 1.35, anemY + len, anemZ + Math.sin(ang) * spread * 1.35]
            ];
            const tGeo = makeTaperedTube(tPts, [0.024 * S, 0.020 * S, 0.014 * S], lodSeg(10, 6), lodSeg(6, 5), { profile: 'round', capEnds: true });
            const tMesh = makeMesh(`anemone_tentacle_${ti + 1}`, tGeo, matSponge);
            animGroup.add(tMesh);
            satelliteNodes.push(tMesh);

            const tipBulb = makeMesh(`anemone_tip_${ti + 1}`, polypGeo, matPolypGlow, false);
            tipBulb.position.set(tPts[2][0], tPts[2][1], tPts[2][2]);
            animGroup.add(tipBulb);
        }

        // 7C. Three Swaying Vinyl Kelp Fronds on -X / -Z rear flank
        const kelpSpecs = [
            { x: -L.domeRx * 0.54, z: -L.domeRz * 0.68, w: 0.13 * S, h: 0.62 * S, rotY: 0.55, tiltZ: 0.16 },
            { x: -L.domeRx * 0.68, z: -L.domeRz * 0.52, w: 0.11 * S, h: 0.48 * S, rotY: 1.15, tiltZ: 0.24 },
            { x: -L.domeRx * 0.40, z: -L.domeRz * 0.78, w: 0.10 * S, h: 0.42 * S, rotY: -0.25, tiltZ: -0.14 }
        ];
        for (let ki = 0; ki < kelpSpecs.length; ki++) {
            const kp = kelpSpecs[ki];
            const kGeo = makeSubdividedSheet(kp.w, kp.h, 0.018 * S, {
                segX: 4,
                segY: 8,
                topWidthRatio: 0.35,
                bottomWidthRatio: 0.65,
                curveZ: 0.08 * S,
                pleatAmp: 0.018 * S,
                pleatCount: 2,
                centered: false
            });
            const kMesh = markNamedPart(makeMesh(`reef_kelp_frond_${ki + 1}`, kGeo, matKelp));
            kMesh.position.set(kp.x, L.plinthH * 0.52, kp.z);
            kMesh.rotation.set(0.08, kp.rotY, kp.tiltZ);
            animGroup.add(kMesh);
            satelliteNodes.push(kMesh);
        }
    }
    polypGeo.dispose();

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH * 0.55, L.plinthRz + 0.08 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [0, L.domeCenterY + L.domeRy + 0.04 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('vfx_emitter', animGroup, [0, L.domeCenterY + L.domeRy + 0.06 * S, 0.04 * S], [0, 0, 0], {
        accepts: ['vfx_status', 'vfx_trail']
    });

    addAutoCollider([reefPlinth, coralCore, budCore], {
        name: 'col_brain_coral_main',
        type: 'box',
        parentNode: animGroup,
        layer: 'terrain'
    });
    if (satelliteNodes.length > 0) {
        addAutoCollider(satelliteNodes, {
            name: 'col_coral_satellites',
            type: 'box',
            parentNode: animGroup,
            layer: 'foliage'
        });
    }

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