// Asset: hex_water_tile | Pack: hex_strategy_pack | OpenPoly3D V1.0 Recipe
// Pointy-Top 1.732m hex water tile with dual-strata basin, caustics, sea-stacks, and mooring buoy.
export const meta = {
    id: 'hex_water_tile',
    name: 'Hex Water Tile',
    pack: 'hex_strategy_pack',
    archetype: 'hex_tile',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 1.732,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hex_grid_tile', 'coastal_water_road'],
    sceneTags: ['hex', 'tile', 'water', 'ocean', 'coast', 'reef', 'strategy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'azure_lagoon', options: ['azure_lagoon', 'deep_abyss', 'arctic_fjord'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        reefHeight: { type: 'number', group: 'proportion', default: 2, min: 1, max: 4, step: 1 },
        rockCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasBuoyAndPier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Azure Reef Lagoon', values: { colorway: 'azure_lagoon', accentColor: '', reefHeight: 2, rockCount: 4, hasBuoyAndPier: true, nightMode: false } },
        compact_min: { label: 'Calm Open Shoal', values: { colorway: 'azure_lagoon', accentColor: '', reefHeight: 1, rockCount: 2, hasBuoyAndPier: false, nightMode: false } },
        grand_max: { label: 'Deep Sea Crags', values: { colorway: 'deep_abyss', accentColor: '', reefHeight: 4, rockCount: 6, hasBuoyAndPier: true, nightMode: false } },
        night_or_state: { label: 'Bioluminescent Night', values: { colorway: 'deep_abyss', accentColor: '#00E5FF', reefHeight: 3, rockCount: 5, hasBuoyAndPier: true, nightMode: true } },
        alt_silhouette: { label: 'Arctic Drift Fjord', values: { colorway: 'arctic_fjord', accentColor: '#8FD3F4', reefHeight: 3, rockCount: 4, hasBuoyAndPier: false, nightMode: false } }
    },
    relatedAssets: ['hex_coastal_harbor', 'hex_lighthouse_isle', 'hex_river_bridge', 'hex_coral_atoll'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeSmoothBlob, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, mountPivotAtLocal,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['azure_lagoon', 'deep_abyss', 'arctic_fjord'], 'azure_lagoon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const reefHeight = clampInt(options.reefHeight, 1, 4, 2);
    const rockCount = clampInt(options.rockCount, 2, 6, 4);
    const hasBuoyAndPier = options.hasBuoyAndPier !== undefined ? Boolean(options.hasBuoyAndPier) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, reefHeight, rockCount, hasBuoyAndPier, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        azure_lagoon: {
            bedrock: '#4A525C', rim: '#7C8794', sand: '#DFC18A', shoal: '#C8A870',
            water: '#2CA8D8', waterDeep: '#1A76A8', foam: '#EEF8FC', rock: '#6F7A86',
            kelp: '#2E8B57', wood: '#8F623B', brass: '#D4A24C', buoy: '#C93B4B',
            lantern: '#FF9E2C', glow: '#00E5FF'
        },
        deep_abyss: {
            bedrock: '#2C333D', rim: '#485463', sand: '#5B6470', shoal: '#46505C',
            water: '#16608F', waterDeep: '#0D3B5E', foam: '#CDEBF7', rock: '#4B5563',
            kelp: '#1F6F63', wood: '#6E4726', brass: '#C49442', buoy: '#D9534F',
            lantern: '#FFB347', glow: '#00E5FF'
        },
        arctic_fjord: {
            bedrock: '#4B5A6B', rim: '#DDE9F5', sand: '#8DA0B2', shoal: '#B7C9DA',
            water: '#4EAAD6', waterDeep: '#2B6E94', foam: '#F4FAFF', rock: '#697B8E',
            kelp: '#3A7370', wood: '#7D5C43', brass: '#C8A55C', buoy: '#2F6FD6',
            lantern: '#FFAA3B', glow: '#8FD3F4'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.azure_lagoon;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        R: 1.0,
        skirtDepth: 0.40,
        baseDepth: 0.25,
        rimDepth: 0.15,
        rBasin: 0.87,
        seabedY: -0.145,
        waterTopY: -0.004,
        topY: 0.0,
        reefScaleY: 0.72 + (reefHeight - 1) * 0.24,
        shoalLift: 0.018 + (reefHeight - 1) * 0.010
    });

    const matBedrock = makeMat('mat_water_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matRim = makeMat('mat_water_rim', 'stone_mineral', {
        color: pal.rim, roughness: 0.86, metalness: 0.03
    });
    const matSand = makeMat('mat_water_sand', 'primary_surface', {
        color: pal.sand, roughness: 0.88, metalness: 0.01
    });
    const matShoal = makeMat('mat_water_shoal', 'secondary_trim', {
        color: pal.shoal, roughness: 0.85, metalness: 0.02
    });
    const matRock = makeMat('mat_water_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.84, metalness: 0.04
    });
    const matFoam = makeMat('mat_water_foam', 'secondary_trim', {
        color: pal.foam, roughness: 0.36, metalness: 0.04
    });
    const matKelp = makeMat('mat_water_kelp', 'primary_surface', {
        color: pal.kelp, roughness: 0.76, metalness: 0.02
    });
    const matWood = makeMat('mat_water_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03
    });
    const matBuoy = makeMat('mat_water_buoy', 'cloth_accent', {
        color: pal.buoy, roughness: 0.44, metalness: 0.06
    });
    const matBrass = makeMat('mat_water_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86
    });
    const matWater = makeMat('mat_water_surface', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.68, depthWrite: false, side: THREE.FrontSide
    });
    registerMaterialEffect(matWater, { scrollUV: [0.04, 0.02] });

    const matLantern = makeMat('mat_water_lantern', 'emissive_core', {
        color: pal.lantern, roughness: 0.16, metalness: 0.10,
        emissive: pal.lantern, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: pal.lantern, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.lantern, nightEmissiveIntensity: 1.50
    });
    const matGlow = makeMat('mat_water_biolum', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCaustics = makeCanvasDecal('mat_water_caustics_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const grad = ctx.createRadialGradient(cx, cy, w * 0.05, cx, cy, w * 0.48);
        grad.addColorStop(0, 'rgba(44, 168, 216, 0.48)');
        grad.addColorStop(0.65, 'rgba(26, 118, 168, 0.30)');
        grad.addColorStop(1, 'rgba(26, 118, 168, 0.0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = 'rgba(235, 250, 255, 0.42)';
        ctx.lineWidth = 3;
        for (let r = 1; r <= 4; r++) {
            ctx.beginPath();
            ctx.arc(cx, cy, w * (0.09 * r), 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(180, 240, 255, 0.28)';
        ctx.lineWidth = 2;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 + 0.2;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * w * 0.22, cy + Math.sin(a) * h * 0.22, w * 0.11, 0, Math.PI * 2);
            ctx.stroke();
        }
    }, { size: 256, clipCircle: true, transparent: true, roughness: 0.24, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.azure_lagoon;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_water_bedrock) matByName.mat_water_bedrock.color.set(p.bedrock);
        if (matByName.mat_water_rim) matByName.mat_water_rim.color.set(p.rim);
        if (matByName.mat_water_sand) matByName.mat_water_sand.color.set(p.sand);
        if (matByName.mat_water_shoal) matByName.mat_water_shoal.color.set(p.shoal);
        if (matByName.mat_water_rock) matByName.mat_water_rock.color.set(p.rock);
        if (matByName.mat_water_foam) matByName.mat_water_foam.color.set(p.foam);
        if (matByName.mat_water_kelp) matByName.mat_water_kelp.color.set(p.kelp);
        if (matByName.mat_water_wood) matByName.mat_water_wood.color.set(p.wood);
        if (matByName.mat_water_buoy) matByName.mat_water_buoy.color.set(p.buoy);
        if (matByName.mat_water_brass) matByName.mat_water_brass.color.set(p.brass);
        if (matByName.mat_water_surface) matByName.mat_water_surface.color.set(p.water);
        if (matByName.mat_water_lantern) {
            matByName.mat_water_lantern.color.set(p.lantern);
            setDayEmissive(matByName.mat_water_lantern, p.lantern, 0.35);
            setNightEmissive(matByName.mat_water_lantern, p.lantern, 1.50);
        }
        if (matByName.mat_water_biolum) {
            matByName.mat_water_biolum.color.set(g);
            setDayEmissive(matByName.mat_water_biolum, g, 0.20);
            setNightEmissive(matByName.mat_water_biolum, g, 1.45);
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

    // 1. Primary Dual-Strata Hex Basin (exact 1.732m flat-to-flat, -0.40m skirt to y = 0.0 mating plane)
    const baseGeo = makeBeveledExtrude(makeHexPts(L.R), L.baseDepth, 0.014, { axis: 'y', bevelSegments: 1 });
    const baseMesh = markNamedPart(makeMesh('hex_bedrock_base', baseGeo, matBedrock));
    baseMesh.position.set(0, -L.skirtDepth + L.baseDepth * 0.5, 0);
    animGroup.add(baseMesh);
    baseGeo.dispose();

    const rimGeo = makeBeveledExtrude(makeHexPts(L.R), L.rimDepth, 0.010, {
        axis: 'y', bevelSegments: 1, holes: [makeHexPts(L.rBasin)]
    });
    const rimMesh = markNamedPart(makeMesh('hex_basin_rim', rimGeo, matRim));
    rimMesh.position.set(0, -L.rimDepth * 0.5, 0);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    // 2. Stepped Sandy Seabed & Submerged Shoal Shelf
    const seabedGeo = makeBeveledExtrude(makeHexPts(L.rBasin - 0.012), 0.036, 0.006, { axis: 'y', bevelSegments: 1 });
    const seabedMesh = markNamedPart(makeMesh('hex_seabed_floor', seabedGeo, matSand));
    seabedMesh.position.set(0, L.seabedY, 0);
    animGroup.add(seabedMesh);
    seabedGeo.dispose();

    const shoalGeo = makeBeveledExtrude(makeHexPts(L.rBasin * 0.64), 0.030 + L.shoalLift, 0.008, { axis: 'y', bevelSegments: 1 });
    const shoalMesh = markNamedPart(makeMesh('hex_shoal_shelf', shoalGeo, matShoal));
    shoalMesh.position.set(-0.08, L.seabedY + 0.014 + L.shoalLift * 0.5, -0.06);
    animGroup.add(shoalMesh);
    shoalGeo.dispose();

    mountSurfaceDecal('hex_water_caustics', seabedMesh, matCaustics, [1.26, 1.26], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005
    });

    // 3. Translucent Water Surface (flush at sea-level mating plane y = 0)
    const waterGeo = makeBeveledExtrude(makeHexPts(L.rBasin + 0.014), 0.026, 0.004, { axis: 'y', bevelSegments: 1 });
    const waterMesh = markNamedPart(makeMesh('hex_water_surface', waterGeo, matWater, false));
    waterMesh.position.set(0, L.waterTopY - 0.013, 0);
    animGroup.add(waterMesh);
    waterGeo.dispose();

    // 4. Sculpted Surface Wave Crests (embedded cleanly into water surface)
    const waveSpecs = [
        [[-0.30, -0.006, 0.14], [-0.14, 0.008, 0.18], [0.06, 0.005, 0.12], [0.22, -0.006, 0.16]],
        [[-0.22, -0.006, -0.18], [-0.04, 0.007, -0.14], [0.16, 0.006, -0.20], [0.30, -0.006, -0.15]],
        [[-0.14, -0.006, 0.36], [0.02, 0.006, 0.39], [0.18, -0.006, 0.34]],
        [[-0.36, -0.006, -0.04], [-0.24, 0.006, 0.02], [-0.12, -0.006, -0.03]]
    ];
    for (let wi = 0; wi < waveSpecs.length; wi++) {
        const wGeo = makeTaperedTube(waveSpecs[wi], [0.006, 0.015, 0.012, 0.005], 10, 6, {
            profile: 'd_trim', normalHint: [0, 1, 0], aspect: 0.65
        });
        const wMesh = makeMesh(`hex_wave_crest_${wi + 1}`, wGeo, matFoam, false);
        animGroup.add(wMesh);
        wGeo.dispose();
    }

    // 5. Coastal Reef Sea-Stacks & Foam Collars (strictly within apothem <= 0.74m, center kept open)
    const rockSlots = [
        [-0.48, -0.26, 1.15, 1.10],
        [0.46, 0.24, 1.05, 0.95],
        [-0.42, 0.32, 0.88, 0.85],
        [0.44, -0.32, 0.96, 1.00],
        [0.08, -0.52, 0.82, 0.80],
        [-0.10, 0.52, 0.80, 0.78]
    ];
    const rockBaseGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.14, 0)));
    const rockCrownGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.095, 0)));
    const foamRingGeo = makeLatheProfile([
        [0.10, -0.010], [0.165, -0.008], [0.18, 0.002], [0.15, 0.009], [0.10, 0.006], [0.10, -0.010]
    ], 14);

    for (let i = 0; i < rockCount; i++) {
        const [rx, rz, sx, sy] = rockSlots[i];
        const stackH = sy * L.reefScaleY;
        const rMesh = markNamedPart(makeMesh(`hex_reef_rock_${i + 1}`, rockBaseGeo, matRock));
        rMesh.position.set(rx, -0.055 + stackH * 0.035, rz);
        rMesh.scale.set(sx, stackH * 1.18, sx * 0.92);
        rMesh.rotation.set((rand() - 0.5) * 0.22, i * 1.15, (rand() - 0.5) * 0.22);
        animGroup.add(rMesh);

        const fMesh = makeMesh(`hex_foam_collar_${i + 1}`, foamRingGeo, matFoam, false);
        fMesh.position.set(rx, L.waterTopY - 0.002, rz);
        fMesh.scale.set(sx * 0.96, 1.0, sx * 0.90);
        animGroup.add(fMesh);

        if (reefHeight >= 2 && i < 3) {
            const cMesh = makeMesh(`hex_reef_crown_${i + 1}`, rockCrownGeo, colorway === 'arctic_fjord' ? matRim : matRock);
            cMesh.position.set(rx * 0.96, 0.035 + (reefHeight - 2) * 0.042, rz * 0.96);
            cMesh.scale.set(sx * 0.78, 0.75 + (reefHeight - 2) * 0.22, sx * 0.76);
            cMesh.rotation.y = i * 0.8 + 0.5;
            animGroup.add(cMesh);
        }
    }
    rockBaseGeo.dispose();
    rockCrownGeo.dispose();
    foamRingGeo.dispose();

    // 6. Submerged Seabed Pebbles, Kelp Fronds & Bioluminescent Reef Polyps
    const pebbleGeo = makeFaceted(new THREE.DodecahedronGeometry(0.055, 0));
    for (let p = 0; p < 5; p++) {
        const pa = (p / 5) * Math.PI * 2 + 0.35;
        const pr = 0.24 + (p % 2) * 0.14;
        const peb = makeMesh(`hex_submerged_pebble_${p + 1}`, pebbleGeo, p % 2 === 0 ? matRock : matBedrock);
        peb.position.set(Math.cos(pa) * pr, L.seabedY + 0.022, Math.sin(pa) * pr);
        peb.scale.set(1.25, 0.55, 0.95);
        peb.rotation.y = pa;
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    const kelpAnchors = [[-0.28, -0.34], [0.30, 0.34], [-0.34, 0.12]];
    for (let k = 0; k < kelpAnchors.length; k++) {
        const [kx, kz] = kelpAnchors[k];
        const kGeo = makeTaperedTube([
            [0, -0.02, 0], [0.018, 0.04, 0.012], [-0.012, 0.085, -0.010], [0.008, 0.125, 0.006]
        ], [0.014, 0.012, 0.009, 0.003], 8, 5, { profile: 'ribbon', aspect: 0.45 });
        const kMesh = makeMesh(`hex_sea_kelp_${k + 1}`, kGeo, matKelp, false);
        kMesh.position.set(kx, L.seabedY + 0.015, kz);
        kMesh.rotation.y = k * 2.1;
        animGroup.add(kMesh);
        kGeo.dispose();
    }

    const polypGeo = makeSmoothBlob(0.028, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.1, scaleY: 0.85, scaleZ: 1.1 });
    const polypCoords = [[-0.44, -0.22], [0.42, 0.20], [-0.38, 0.28]];
    for (let b = 0; b < polypCoords.length; b++) {
        const [bx, bz] = polypCoords[b];
        const bMesh = makeMesh(`hex_biolum_polyp_${b + 1}`, polypGeo, matGlow, false);
        bMesh.position.set(bx, 0.010, bz);
        animGroup.add(bMesh);
    }
    polypGeo.dispose();

    // 7. Miniature Wooden Mooring Pier & Articulated Navigation Buoy (toggleable structure)
    if (hasBuoyAndPier) {
        const pierPts = [[-0.50, 0.04, 0.16], [-0.42, -0.06, 0.20], [-0.34, 0.06, 0.14]];
        for (let pi = 0; pi < pierPts.length; pi++) {
            const [px, pz, pH] = pierPts[pi];
            const rPiling = 0.026;
            const totalH = pH + 0.16;
            const pGeo = makeLatheProfile([
                [0, 0], [rPiling * 1.12, 0], [rPiling, totalH * 0.90], [rPiling * 0.82, totalH], [0, totalH]
            ], 8);
            const pMesh = markNamedPart(makeMesh(`hex_pier_piling_${pi + 1}`, pGeo, matWood));
            pMesh.position.set(px, L.seabedY, pz);
            pMesh.rotation.set((rand() - 0.5) * 0.06, 0, (rand() - 0.5) * 0.06);
            animGroup.add(pMesh);
            pGeo.dispose();
        }

        const plankGeo = makeRoundedBox(0.22, 0.022, 0.075, 0.005, { segments: 2, smoothness: 2.3 });
        for (let di = 0; di < 2; di++) {
            const dMesh = markNamedPart(makeMesh(`hex_pier_plank_${di + 1}`, plankGeo, matWood));
            dMesh.position.set(-0.42, 0.078, -0.035 + di * 0.082);
            dMesh.rotation.y = 0.12;
            animGroup.add(dMesh);
        }
        plankGeo.dispose();

        const ropeGeo = new THREE.TorusGeometry(0.032, 0.008, 6, 12);
        const ropeMesh = makeMesh('hex_pier_rope_collar', ropeGeo, matBrass);
        ropeMesh.position.set(-0.42, 0.145, -0.06);
        ropeMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(ropeMesh);
        ropeGeo.dispose();

        const cleatGeo = makeRoundedBox(0.048, 0.016, 0.020, 0.004, { segments: 2 });
        const cleatMesh = makeMesh('hex_pier_cleat', cleatGeo, matBrass);
        cleatMesh.position.set(-0.36, 0.095, 0.04);
        animGroup.add(cleatMesh);
        cleatGeo.dispose();

        const buoyPivot = mountPivotAtLocal('beacon_core_pivot', animGroup, [0.32, L.waterTopY, -0.04], {
            role: 'buoy_bob', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-20, 20] }, idleMotion: { bobAmpMeters: 0.012, bobHz: 0.6 }
        });

        const rBuoy = 0.078;
        const hullGeo = makeLatheProfile([
            [0, -0.050], [rBuoy * 0.85, -0.032], [rBuoy, 0.0],
            [rBuoy * 0.92, 0.042], [rBuoy * 0.52, 0.068], [0, 0.072]
        ], 14);
        const hullMesh = markNamedPart(makeMesh('hex_buoy_hull', hullGeo, matBuoy));
        buoyPivot.add(hullMesh);
        hullGeo.dispose();

        const collarGeo = makeLatheProfile([
            [0.046, 0.044], [0.082, 0.044], [0.082, 0.058], [0.046, 0.058], [0.046, 0.044]
        ], 14);
        const collarMesh = makeMesh('hex_buoy_brass_ring', collarGeo, matBrass);
        buoyPivot.add(collarMesh);
        collarGeo.dispose();

        const strutGeo = new THREE.CylinderGeometry(0.007, 0.009, 0.11, 6);
        for (let si = 0; si < 3; si++) {
            const sa = (si / 3) * Math.PI * 2;
            const sMesh = makeMesh(`hex_buoy_cage_strut_${si + 1}`, strutGeo, matBrass);
            sMesh.position.set(Math.cos(sa) * 0.032, 0.115, Math.sin(sa) * 0.032);
            sMesh.rotation.set(Math.sin(sa) * 0.12, 0, -Math.cos(sa) * 0.12);
            buoyPivot.add(sMesh);
        }
        strutGeo.dispose();

        const coreGeo = new THREE.OctahedronGeometry(0.026, 1);
        const coreMesh = markNamedPart(makeMesh('hex_buoy_lantern_core', coreGeo, matLantern, false));
        coreMesh.position.set(0, 0.135, 0);
        buoyPivot.add(coreMesh);
        coreGeo.dispose();

        const domeGeo = makeLatheProfile([
            [0, 0.158], [0.042, 0.160], [0.036, 0.178], [0.012, 0.196], [0, 0.200]
        ], 10);
        const domeMesh = makeMesh('hex_buoy_cap', domeGeo, matBrass);
        buoyPivot.add(domeMesh);
        domeGeo.dispose();
    }

    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_hex_water_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}