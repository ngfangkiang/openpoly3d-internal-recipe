// Asset: isometric_pond_tile | Pack: hex_strategy_pack | OpenPoly3D V1.0 Recipe
// Pointy-Top 1.732m isometric pond diorama hex tile with recessed water basin, koi, lilies & optional pier/lantern.
export const meta = {
    id: 'isometric_pond_tile',
    name: 'Isometric Pond Tile',
    pack: 'hex_strategy_pack',
    archetype: 'hex_tile',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 1.732,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hex_grid_tile', 'coastal_water_road'],
    sceneTags: ['hex', 'tile', 'isometric', 'pond', 'water', 'lilypad', 'koi', 'diorama'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'spring_koi', options: ['spring_koi', 'autumn_zen', 'frost_lotus'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bankHeight: { type: 'number', group: 'proportion', default: 0.10, min: 0.06, max: 0.18, step: 0.02 },
        lilyCount: { type: 'number', group: 'structure', default: 5, min: 2, max: 8, step: 1 },
        hasPierLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Spring Koi Pond', values: { colorway: 'spring_koi', accentColor: '', bankHeight: 0.10, lilyCount: 5, hasPierLantern: true, nightMode: false } },
        compact_min: { label: 'Shallow Meadow Pool', values: { colorway: 'spring_koi', accentColor: '', bankHeight: 0.06, lilyCount: 2, hasPierLantern: false, nightMode: false } },
        grand_max: { label: 'Autumn Zen Sanctuary', values: { colorway: 'autumn_zen', accentColor: '', bankHeight: 0.18, lilyCount: 8, hasPierLantern: true, nightMode: false } },
        night_or_state: { label: 'Lanternlit Frost Lotus', values: { colorway: 'frost_lotus', accentColor: '#FF9E2C', bankHeight: 0.12, lilyCount: 6, hasPierLantern: true, nightMode: true } },
        alt_silhouette: { label: 'Wild Autumn Basin', values: { colorway: 'autumn_zen', accentColor: '#FF6B8A', bankHeight: 0.14, lilyCount: 4, hasPierLantern: false, nightMode: false } }
    },
    relatedAssets: ['isometric_bamboo_grove_hex', 'isometric_stone_bridge_hex', 'isometric_shrine_hill_hex', 'isometric_waterfall_cliff_hex'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeBeveledExtrude, makeRoundedBox, makeFaceted,
        makeSmoothBlob, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['spring_koi', 'autumn_zen', 'frost_lotus'], 'spring_koi');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bankHeight = clamp(options.bankHeight, 0.06, 0.18, 0.10);
    const lilyCount = clampInt(options.lilyCount, 2, 8, 5);
    const hasPierLantern = options.hasPierLantern !== undefined ? Boolean(options.hasPierLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, bankHeight, lilyCount, hasPierLantern, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        spring_koi: {
            bedrock: '#4A525D', bed: '#9C8B72', grass: '#56A846', moss: '#3B8C5A',
            rock: '#7A828E', wood: '#9C6B3F', reed: '#5E4229', lily: '#2F8A4E',
            water: '#3CC6D6', koi: '#F25C2A', lotus: '#FF8AA8', glow: '#FF9E2C'
        },
        autumn_zen: {
            bedrock: '#443E46', bed: '#8C7A64', grass: '#B37A3C', moss: '#8A5632',
            rock: '#6C707A', wood: '#7A4E2D', reed: '#4E3422', lily: '#4D7D3B',
            water: '#3FA7B5', koi: '#F7A22D', lotus: '#FFF0DC', glow: '#FF9E2C'
        },
        frost_lotus: {
            bedrock: '#435060', bed: '#7F8FA0', grass: '#D8E8F4', moss: '#8FB0C6',
            rock: '#6F7F92', wood: '#6E5849', reed: '#4C5562', lily: '#387A74',
            water: '#56B8DC', koi: '#E8534A', lotus: '#9CE8FF', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.spring_koi;
    const glowHex = resolveHex(accentColor, pal.glow);

    const waterY = -0.022;
    const topY = 0.018;
    const L = strictLayout({
        R: 1.0,
        skirtDepth: 0.32,
        rimDepth: 0.088,
        bedY: -0.072,
        waterY,
        topY,
        bankHeight,
        rPondX: 0.56,
        rPondZ: 0.54,
        safeApothem: 0.74
    });

    const matBedrock = makeMat('mat_pond_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matBed = makeMat('mat_pond_bed', 'stone_mineral', {
        color: pal.bed, roughness: 0.88, metalness: 0.02
    });
    const matGrass = makeMat('mat_pond_grass', 'primary_surface', {
        color: pal.grass, roughness: 0.84, metalness: 0.02, aoMode: 'warm'
    });
    const matMoss = makeMat('mat_pond_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.82, metalness: 0.02, aoMode: 'warm'
    });
    const matRock = makeMat('mat_pond_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.86, metalness: 0.04,
        microTexture: true, microKind: 'stone'
    });
    const matWood = makeMat('mat_pond_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03,
        microTexture: true, microKind: 'wood'
    });
    const matReed = makeMat('mat_pond_reed', 'secondary_trim', {
        color: pal.reed, roughness: 0.78, metalness: 0.02
    });
    const matLily = makeMat('mat_lily_pad', 'primary_surface', {
        color: pal.lily, roughness: 0.44, metalness: 0.04
    });
    const matLotus = makeMat('mat_lotus_petal', 'cloth_accent', {
        color: pal.lotus, roughness: 0.42, metalness: 0.04
    });
    const matKoi = makeMat('mat_koi_fish', 'cloth_accent', {
        color: pal.koi, roughness: 0.24, metalness: 0.08
    });
    const matBrass = makeMat('mat_pond_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matWater = makeMat('mat_pond_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.80, depthWrite: false,
        clearcoat: 0.90, clearcoatRoughness: 0.08, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matCaustics = makeCanvasDecal('decal_pond_caustics', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const grad = ctx.createRadialGradient(cx, cy, w * 0.05, cx, cy, w * 0.48);
        grad.addColorStop(0, 'rgba(143, 240, 255, 0.36)');
        grad.addColorStop(0.65, 'rgba(72, 196, 214, 0.22)');
        grad.addColorStop(1, 'rgba(40, 110, 128, 0.0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(220, 252, 255, 0.34)';
        ctx.lineWidth = 4;
        for (let r = 1; r <= 4; r++) {
            ctx.beginPath();
            ctx.arc(cx + (r % 2 === 0 ? 12 : -10), cy + (r - 2) * 8, r * w * 0.095, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.fillStyle = 'rgba(65, 58, 48, 0.28)';
        for (let i = 0; i < 18; i++) {
            const a = (i / 18) * Math.PI * 2 + 0.3;
            const d = w * (0.14 + (i % 3) * 0.09);
            ctx.beginPath();
            ctx.ellipse(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 9 + (i % 4) * 3, 6 + (i % 3) * 2, a, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 256, roughness: 0.78, metalness: 0.02, clipCircle: true, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.spring_koi;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pond_bedrock) matByName.mat_pond_bedrock.color.set(p.bedrock);
        if (matByName.mat_pond_bed) matByName.mat_pond_bed.color.set(p.bed);
        if (matByName.mat_pond_grass) matByName.mat_pond_grass.color.set(p.grass);
        if (matByName.mat_pond_moss) matByName.mat_pond_moss.color.set(p.moss);
        if (matByName.mat_pond_rock) matByName.mat_pond_rock.color.set(p.rock);
        if (matByName.mat_pond_wood) matByName.mat_pond_wood.color.set(p.wood);
        if (matByName.mat_pond_reed) matByName.mat_pond_reed.color.set(p.reed);
        if (matByName.mat_lily_pad) matByName.mat_lily_pad.color.set(p.lily);
        if (matByName.mat_lotus_petal) matByName.mat_lotus_petal.color.set(p.lotus);
        if (matByName.mat_koi_fish) matByName.mat_koi_fish.color.set(p.koi);
        if (matByName.mat_pond_water) matByName.mat_pond_water.color.set(p.water);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.35);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.65);
        }
    });

    const makeHexPts = (rad) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const ang = i * (Math.PI / 3) + Math.PI / 6;
            pts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
        }
        return pts;
    };

    const makePondContour = (scaleMult, clockwise) => {
        const segs = 18;
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const idx = clockwise ? (segs - 1 - i) : i;
            const ang = (idx / segs) * Math.PI * 2;
            const wobble = 1.0 + 0.08 * Math.sin(ang * 2 + 0.6) + 0.05 * Math.cos(ang * 3 - 0.4);
            pts.push([
                Math.cos(ang) * L.rPondX * wobble * scaleMult,
                Math.sin(ang) * L.rPondZ * wobble * scaleMult
            ]);
        }
        return pts;
    };

    const skirtGeo = makeBeveledExtrude(makeHexPts(L.R), L.skirtDepth, 0.015, { axis: 'y', bevelSegments: 2 });
    const skirtMesh = markNamedPart(makeMesh('hex_bedrock_skirt', skirtGeo, matBedrock));
    skirtMesh.position.set(0, -0.40 + L.skirtDepth * 0.5, 0);
    animGroup.add(skirtMesh);
    skirtGeo.dispose();

    const bedGeo = makeBeveledExtrude(makeHexPts(L.R * 0.94), 0.036, 0.008, { axis: 'y', bevelSegments: 1 });
    const bedMesh = markNamedPart(makeMesh('hex_pond_bed', bedGeo, matBed));
    bedMesh.position.set(0, L.bedY, 0);
    animGroup.add(bedMesh);
    bedGeo.dispose();

    mountSurfaceDecal('pond_caustics_decal', bedMesh, matCaustics, [1.14, 1.14], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const rimGeo = makeBeveledExtrude(makeHexPts(L.R * 0.992), L.rimDepth, 0.012, {
        axis: 'y', bevelSegments: 2, holes: [makePondContour(1.0, true)]
    });
    const rimMesh = markNamedPart(makeMesh('hex_grass_bank_ring', rimGeo, matGrass));
    rimMesh.position.set(0, -L.rimDepth * 0.5, 0);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    const waterGeo = makeBeveledExtrude(makePondContour(1.05, false), 0.024, 0.004, { axis: 'y', bevelSegments: 1 });
    const waterMesh = markNamedPart(makeMesh('pond_water_surface', waterGeo, matWater, false));
    waterMesh.position.set(0, L.waterY, 0);
    animGroup.add(waterMesh);
    waterGeo.dispose();

    const bankSpecs = [
        { name: 'bank_mound_nw', x: -0.44, z: -0.44, rx: 0.26, rz: 0.22, hMult: 0.95, mat: matGrass },
        { name: 'bank_mound_ne', x: 0.42, z: -0.42, rx: 0.28, rz: 0.23, hMult: 1.0, mat: matGrass },
        { name: 'bank_mound_e', x: 0.56, z: 0.06, rx: 0.18, rz: 0.24, hMult: 0.72, mat: matMoss }
    ];
    for (const bs of bankSpecs) {
        const mH = L.bankHeight * bs.hMult;
        const moundGeo = makeSmoothBlob(1.0, {
            wSeg: 10, hSeg: 7, amp: 0.09, freq: 2.4,
            scaleX: bs.rx, scaleY: mH, scaleZ: bs.rz, seed: Math.round((bs.x + 2) * 31)
        });
        const mMesh = markNamedPart(makeMesh(bs.name, moundGeo, bs.mat));
        mMesh.position.set(bs.x, mH * 0.28 - 0.012, bs.z);
        animGroup.add(mMesh);
        moundGeo.dispose();
    }

    const stoneCenterGeo = makeRoundedBox(0.24, 0.092, 0.22, 0.032, { segments: 2, smoothness: 2.3 });
    const stoneCenter = markNamedPart(makeMesh('pond_center_stepping_stone', stoneCenterGeo, matRock));
    stoneCenter.position.set(0, L.topY - 0.046, 0);
    stoneCenter.rotation.y = 0.24;
    animGroup.add(stoneCenter);
    stoneCenterGeo.dispose();

    const stepSubGeo = makeRoundedBox(0.16, 0.088, 0.15, 0.026, { segments: 2, smoothness: 2.3 });
    for (const [si, sx, sz, sRot] of [[1, 0.16, 0.28, -0.35], [2, 0.30, 0.50, 0.42]]) {
        const st = makeMesh(`pond_stepping_stone_${si}`, stepSubGeo, matRock);
        st.position.set(sx, L.waterY - 0.024, sz);
        st.rotation.y = sRot;
        animGroup.add(st);
    }
    stepSubGeo.dispose();

    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.11, 0)));
    const boulderSpecs = [
        [-0.56, -0.18, 1.15, 0.78, 0.95, 0.02],
        [-0.22, -0.58, 1.25, 0.85, 1.05, 0.03],
        [0.14, -0.56, 0.92, 0.68, 0.88, 0.02],
        [0.54, -0.22, 1.08, 0.76, 0.92, 0.03],
        [0.54, 0.28, 0.88, 0.62, 0.85, 0.01],
        [-0.08, 0.60, 0.96, 0.58, 0.82, 0.01]
    ];
    for (let i = 0; i < boulderSpecs.length; i++) {
        const [bx, bz, sx, sy, sz, by] = boulderSpecs[i];
        const bMesh = makeMesh(`pond_boulder_${i + 1}`, boulderGeo, i % 2 === 0 ? matRock : matBedrock);
        bMesh.position.set(bx, by, bz);
        bMesh.scale.set(sx, sy, sz);
        bMesh.rotation.set((rand() - 0.5) * 0.22, i * 1.1, (rand() - 0.5) * 0.22);
        animGroup.add(bMesh);
    }
    boulderGeo.dispose();

    const koiPts = [
        [-0.06, 0, -0.02], [-0.02, 0.003, 0.01], [0.03, 0.002, 0.02], [0.075, 0, 0.0]
    ];
    const koiGeo = makeTaperedTube(koiPts, [0.005, 0.022, 0.018, 0.004], 10, 8, {
        profile: 'round', normalHint: [0, 1, 0], aspect: 0.78
    });
    for (const [ki, kx, kz, kYaw] of [[1, -0.24, 0.14, 0.55], [2, 0.24, -0.16, -2.35]]) {
        const koi = makeMesh(`pond_koi_fish_${ki}`, koiGeo, matKoi, false);
        koi.position.set(kx, L.waterY - 0.012, kz);
        koi.rotation.y = kYaw;
        animGroup.add(koi);
    }
    koiGeo.dispose();

    const makeLilyPadPts = (rPad) => {
        const pts = [[0, 0]];
        const segs = 12;
        const startA = 0.28;
        const endA = Math.PI * 2 - 0.28;
        for (let i = 0; i <= segs; i++) {
            const a = startA + (i / segs) * (endA - startA);
            pts.push([Math.cos(a) * rPad, Math.sin(a) * rPad]);
        }
        return pts;
    };
    const lotusPetalGeo = makeSmoothBlob(0.026, { wSeg: 6, hSeg: 5, amp: 0.06, scaleX: 0.72, scaleY: 0.45, scaleZ: 1.35 });
    const lotusCoreGeo = new THREE.SphereGeometry(0.016, 8, 6);
    const lilySlots = [
        [-0.30, -0.18, 0.095], [0.28, 0.04, 0.088], [-0.14, 0.34, 0.082],
        [0.06, -0.34, 0.092], [-0.36, 0.04, 0.076], [0.34, -0.24, 0.078],
        [-0.18, -0.36, 0.074], [0.16, 0.18, 0.072]
    ];
    for (let i = 0; i < lilyCount; i++) {
        const [lx, lz, rPad] = lilySlots[i % lilySlots.length];
        const padGeo = makeBeveledExtrude(makeLilyPadPts(rPad), 0.012, 0.003, { axis: 'y', bevelSegments: 1 });
        const pad = makeMesh(`pond_lily_pad_${i + 1}`, padGeo, matLily, false);
        pad.position.set(lx, L.waterY + 0.008, lz);
        pad.rotation.y = i * 1.45 + 0.3;
        animGroup.add(pad);
        padGeo.dispose();

        if (i % 2 === 0) {
            const baseLotusY = L.waterY + 0.020;
            for (let p = 0; p < 5; p++) {
                const pa = (p / 5) * Math.PI * 2 + i * 0.5;
                const pet = makeMesh(`pond_lotus_petal_${i + 1}_${p + 1}`, lotusPetalGeo, matLotus, false);
                pet.position.set(lx + Math.cos(pa) * 0.022, baseLotusY, lz + Math.sin(pa) * 0.022);
                pet.rotation.set(-0.35, -pa + Math.PI * 0.5, 0);
                animGroup.add(pet);
            }
            const core = makeMesh(`pond_lotus_core_${i + 1}`, lotusCoreGeo, matGlow, false);
            core.position.set(lx, baseLotusY + 0.006, lz);
            animGroup.add(core);
        }
    }
    lotusPetalGeo.dispose();
    lotusCoreGeo.dispose();

    const cattailHeadGeo = makeLatheProfile([
        [0, 0], [0.011, 0.006], [0.015, 0.024], [0.015, 0.062], [0.010, 0.078], [0, 0.084]
    ], 8);
    const reedClusters = [
        [-0.56, 0.14], [-0.52, 0.22], [-0.58, 0.20],
        [0.48, -0.44], [0.54, -0.38], [0.44, -0.48]
    ];
    for (let i = 0; i < reedClusters.length; i++) {
        const [rx, rz] = reedClusters[i];
        const rH = 0.22 + (i % 3) * 0.05;
        const leanX = (rand() - 0.5) * 0.04;
        const leanZ = (rand() - 0.5) * 0.04;
        const stalkGeo = makeTaperedTube([
            [0, -0.02, 0], [leanX * 0.5, rH * 0.5, leanZ * 0.5], [leanX, rH, leanZ]
        ], [0.008, 0.006, 0.004], 6, 6);
        const stalk = makeMesh(`pond_reed_stalk_${i + 1}`, stalkGeo, matMoss);
        stalk.position.set(rx, 0, rz);
        animGroup.add(stalk);
        stalkGeo.dispose();

        if (i % 2 === 0) {
            const head = makeMesh(`pond_cattail_head_${i + 1}`, cattailHeadGeo, matReed);
            head.position.set(rx + leanX * 0.85, rH - 0.075, rz + leanZ * 0.85);
            animGroup.add(head);
        }
    }
    cattailHeadGeo.dispose();

    const mossTuftGeo = makeSmoothBlob(0.068, { wSeg: 7, hSeg: 5, amp: 0.12, scaleX: 1.25, scaleY: 0.55, scaleZ: 1.05 });
    for (const [mi, mx, mz] of [[1, -0.44, 0.42], [2, 0.12, 0.58], [3, -0.04, -0.60], [4, 0.58, -0.04]]) {
        const tuft = makeMesh(`pond_moss_tuft_${mi}`, mossTuftGeo, matMoss);
        tuft.position.set(mx, 0.008, mz);
        tuft.rotation.y = mi * 0.9;
        animGroup.add(tuft);
    }
    mossTuftGeo.dispose();

    if (hasPierLantern) {
        const pierX = -0.34;
        const pierZ = 0.36;
        const pierYaw = 0.62;
        const pierGroup = new THREE.Group();
        pierGroup.name = 'pond_fishing_pier';
        pierGroup.position.set(pierX, 0, pierZ);
        pierGroup.rotation.y = pierYaw;
        animGroup.add(pierGroup);

        const postGeo = new THREE.CylinderGeometry(0.020, 0.024, 0.16, 7);
        for (const [pi, px, pz] of [[1, -0.10, -0.14], [2, 0.10, -0.14], [3, -0.10, 0.12], [4, 0.10, 0.12]]) {
            const post = makeMesh(`pier_piling_${pi}`, postGeo, matReed);
            post.position.set(px, -0.015, pz);
            pierGroup.add(post);
        }
        postGeo.dispose();

        const stringerGeo = makeRoundedBox(0.032, 0.028, 0.34, 0.006, { segments: 1 });
        for (const [si, sx] of [[1, -0.095], [2, 0.095]]) {
            const str = makeMesh(`pier_stringer_${si}`, stringerGeo, matWood);
            str.position.set(sx, 0.032, -0.01);
            pierGroup.add(str);
        }
        stringerGeo.dispose();

        const plankGeo = makeRoundedBox(0.26, 0.020, 0.068, 0.005, { segments: 2, smoothness: 2.2 });
        for (let p = 0; p < 4; p++) {
            const plank = markNamedPart(makeMesh(`pier_plank_${p + 1}`, plankGeo, matWood));
            plank.position.set(0, 0.052, -0.13 + p * 0.082);
            plank.rotation.set((rand() - 0.5) * 0.03, (rand() - 0.5) * 0.03, (rand() - 0.5) * 0.03);
            pierGroup.add(plank);
        }
        plankGeo.dispose();

        const bollardGeo = makeLatheProfile([
            [0, 0], [0.022, 0], [0.018, 0.045], [0.024, 0.058], [0, 0.066]
        ], 8);
        const bollard = makeMesh('pier_mooring_bollard', bollardGeo, matBrass);
        bollard.position.set(0.10, 0.056, -0.14);
        pierGroup.add(bollard);
        bollardGeo.dispose();

        const lanX = 0.40;
        const lanZ = -0.40;
        const lanBaseY = L.bankHeight * 0.82;

        const lanPedGeo = makeLatheProfile([
            [0, -0.03], [0.088, -0.03], [0.076, 0.035], [0.044, 0.060],
            [0.036, 0.145], [0.072, 0.168], [0, 0.175]
        ], 6);
        const lanPed = markNamedPart(makeMesh('stone_lantern_pedestal', lanPedGeo, matRock));
        lanPed.position.set(lanX, lanBaseY, lanZ);
        animGroup.add(lanPed);
        lanPedGeo.dispose();

        const lanCoreGeo = makeRoundedBox(0.078, 0.088, 0.078, 0.014, { segments: 2 });
        const lanCore = markNamedPart(makeMesh('stone_lantern_core', lanCoreGeo, matGlow, false));
        lanCore.position.set(lanX, lanBaseY + 0.214, lanZ);
        animGroup.add(lanCore);
        lanCoreGeo.dispose();

        const pillarGeo = makeRoundedBox(0.016, 0.094, 0.016, 0.003, { segments: 1 });
        for (const [ci, cx, cz] of [[1, -0.042, -0.042], [2, 0.042, -0.042], [3, -0.042, 0.042], [4, 0.042, 0.042]]) {
            const pil = makeMesh(`stone_lantern_pillar_${ci}`, pillarGeo, matRock);
            pil.position.set(lanX + cx, lanBaseY + 0.214, lanZ + cz);
            animGroup.add(pil);
        }
        pillarGeo.dispose();

        const lanRoofGeo = makeLatheProfile([
            [0, 0], [0.135, 0], [0.118, 0.024], [0.062, 0.068],
            [0.022, 0.095], [0.026, 0.114], [0, 0.132]
        ], 6);
        const lanRoof = markNamedPart(makeMesh('stone_lantern_roof', lanRoofGeo, matRock));
        lanRoof.position.set(lanX, lanBaseY + 0.256, lanZ);
        animGroup.add(lanRoof);
        lanRoofGeo.dispose();
    }

    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_hex_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}