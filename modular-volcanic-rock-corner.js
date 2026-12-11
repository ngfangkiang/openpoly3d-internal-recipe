// Asset: modular_volcanic_rock_corner | Pack: modular_terrain | OpenPoly3D V1.0 Recipe
// Blueprint: 2.0x2.0m locked L-shaped volcanic basalt cliff corner with hexagonal columns,
// walkable flagstone ledge, recessed pulsing magma fissures, and faceted obsidian spires.

export const meta = {
    id: 'modular_volcanic_rock_corner',
    name: 'Modular Volcanic Rock Corner',
    pack: 'modular_terrain',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'terrain_corner', 'walkable_ledge', 'volcanic_glow'],
    sceneTags: ['volcanic', 'lava', 'rock', 'basalt', 'corner', 'modular', 'terrain', 'cliff', 'obsidian'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_magma', options: ['obsidian_magma', 'ash_basalt', 'sulfur_caldera'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cliffHeight: { type: 'number', group: 'proportion', default: 1.6, min: 1.2, max: 2.2, step: 0.2 },
        hasLavaFissures: { type: 'boolean', group: 'structure', default: true },
        hasObsidianSpires: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Obsidian Magma Corner', values: { colorway: 'obsidian_magma', accentColor: '', cliffHeight: 1.6, hasLavaFissures: true, hasObsidianSpires: true, nightMode: false } },
        compact_min: { label: 'Low Ash Basalt Corner', values: { colorway: 'ash_basalt', accentColor: '', cliffHeight: 1.2, hasLavaFissures: false, hasObsidianSpires: false, nightMode: false } },
        grand_max: { label: 'High Volcanic Crag Corner', values: { colorway: 'obsidian_magma', accentColor: '#FF6A00', cliffHeight: 2.2, hasLavaFissures: true, hasObsidianSpires: true, nightMode: false } },
        night_or_state: { label: 'Glowing Magma Night', values: { colorway: 'obsidian_magma', accentColor: '#FF5500', cliffHeight: 1.8, hasLavaFissures: true, hasObsidianSpires: true, nightMode: true } },
        alt_silhouette: { label: 'Sulfur Caldera Ledge', values: { colorway: 'sulfur_caldera', accentColor: '#FFD000', cliffHeight: 1.4, hasLavaFissures: true, hasObsidianSpires: false, nightMode: false } }
    },
    relatedAssets: ['modular_volcanic_rock_straight', 'modular_volcanic_lava_bridge', 'volcanic_obsidian_monolith', 'modular_volcanic_inner_corner'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeSmoothBlob, makeImplicitBlob, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_magma', 'ash_basalt', 'sulfur_caldera'], 'obsidian_magma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cliffHeight = clamp(options.cliffHeight, 1.2, 2.2, 1.6);
    const hasLavaFissures = options.hasLavaFissures !== undefined ? Boolean(options.hasLavaFissures) : true;
    const hasObsidianSpires = options.hasObsidianSpires !== undefined ? Boolean(options.hasObsidianSpires) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, cliffHeight, hasLavaFissures, hasObsidianSpires, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        obsidian_magma: { basalt: '#353842', ash: '#525663', column: '#282B34', obsidian: '#1A1826', lava: '#FF5E1A', rune: '#D98245' },
        ash_basalt: { basalt: '#545861', ash: '#747A85', column: '#3E424A', obsidian: '#252932', lava: '#FF8A2B', rune: '#B8C0CC' },
        sulfur_caldera: { basalt: '#43413B', ash: '#7A7252', column: '#31302B', obsidian: '#22211C', lava: '#FFC414', rune: '#E6C24C' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_magma;
    const lavaHex = resolveHex(accentColor, pal.lava);

    const L = strictLayout({
        tileSize: 2.0,
        halfTile: 1.0,
        baseH: 0.18,
        cliffH: cliffHeight,
        wingDepth: 0.78,
        wingH: cliffHeight * 0.62,
        capH: cliffHeight * 0.18,
        hasLavaFissures,
        hasObsidianSpires
    });

    const aoTopY = L.cliffH + 0.35;
    const matBasalt = makeMat('mat_volc_basalt', 'stone_mineral', {
        color: pal.basalt,
        roughness: 0.89,
        metalness: 0.03,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, aoTopY]
    });
    const matAsh = makeMat('mat_volc_ash', 'primary_surface', {
        color: pal.ash,
        roughness: 0.85,
        metalness: 0.02,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, aoTopY]
    });
    const matColumn = makeMat('mat_volc_column', 'secondary_trim', {
        color: pal.column,
        roughness: 0.78,
        metalness: 0.06,
        microKind: 'stone',
        aoYRange: [0, aoTopY]
    });
    const matObsidian = makeMat('mat_volc_obsidian', 'metal_hardware', {
        color: pal.obsidian,
        roughness: 0.14,
        metalness: 0.36,
        hdrMetalness: 0.68,
        clearcoat: 0.65,
        clearcoatRoughness: 0.12
    });
    const matLava = makeMat('mat_volc_lava', 'emissive_core', {
        color: lavaHex,
        roughness: 0.20,
        metalness: 0.05,
        emissive: lavaHex,
        emissiveIntensity: nightMode ? 1.75 : 0.65,
        dayEmissive: lavaHex,
        dayEmissiveIntensity: 0.65,
        nightEmissive: lavaHex,
        nightEmissiveIntensity: 1.75,
        nightUseAccent: true
    });
    registerMaterialEffect(matLava, { pulseHz: 0.45, pulseAmpRange: [0.82, 1.18] });

    const matRuneDecal = makeCanvasDecal('mat_volc_rune_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.strokeStyle = pal.rune;
        ctx2d.lineWidth = w * 0.055;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.38, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.lineWidth = w * 0.04;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - h * 0.28);
        ctx2d.lineTo(cx + w * 0.24, cy + h * 0.18);
        ctx2d.lineTo(cx - w * 0.24, cy + h * 0.18);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = lavaHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy + h * 0.03, w * 0.075, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        size: 256,
        roughness: 0.72,
        metalness: 0.05,
        clipCircle: true,
        transparent: true,
        dayEmissive: lavaHex,
        dayEmissiveIntensity: 0.15,
        nightEmissive: lavaHex,
        nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_magma;
        const f = rHex(applied.accentColor, p.lava);
        if (matByName.mat_volc_basalt) matByName.mat_volc_basalt.color.set(p.basalt);
        if (matByName.mat_volc_ash) matByName.mat_volc_ash.color.set(p.ash);
        if (matByName.mat_volc_column) matByName.mat_volc_column.color.set(p.column);
        if (matByName.mat_volc_obsidian) matByName.mat_volc_obsidian.color.set(p.obsidian);
        if (matByName.mat_volc_lava) {
            matByName.mat_volc_lava.color.set(f);
            setDayEmissive(matByName.mat_volc_lava, f, 0.65);
            setNightEmissive(matByName.mat_volc_lava, f, 1.75);
        }
        if (matByName.mat_volc_rune_decal) {
            setDayEmissive(matByName.mat_volc_rune_decal, f, 0.15);
            setNightEmissive(matByName.mat_volc_rune_decal, f, 0.85);
        }
    });

    const basePlinth = markNamedPart(makeMesh(
        'tile_base_plinth',
        makeRoundedBox(L.tileSize, L.baseH, L.tileSize, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] }),
        matBasalt
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const cliffBack = markNamedPart(makeMesh(
        'cliff_wing_back',
        makeRoundedBox(L.tileSize, L.wingH, L.wingDepth, 0.022, { segments: 2, smoothness: 2.4, flatAxes: ['x', 'z'] }),
        matBasalt
    ));
    cliffBack.position.set(0, L.baseH + L.wingH * 0.5, -L.halfTile + L.wingDepth * 0.5);
    animGroup.add(cliffBack);

    const leftLenZ = L.tileSize - L.wingDepth;
    const cliffLeft = markNamedPart(makeMesh(
        'cliff_wing_left',
        makeRoundedBox(L.wingDepth, L.wingH, leftLenZ, 0.022, { segments: 2, smoothness: 2.4, flatAxes: ['x', 'z'] }),
        matBasalt
    ));
    cliffLeft.position.set(-L.halfTile + L.wingDepth * 0.5, L.baseH + L.wingH * 0.5, -L.halfTile + L.wingDepth + leftLenZ * 0.5);
    animGroup.add(cliffLeft);

    const capBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.92, L.capH, L.wingDepth - 0.10, 0.024, { segments: 2, smoothness: 2.3, taper: 0.92 }));
    const capBack = markNamedPart(makeMesh('cliff_cap_back', capBackGeo, matAsh));
    capBack.position.set(0, L.baseH + L.wingH + L.capH * 0.5, -L.halfTile + L.wingDepth * 0.5);
    animGroup.add(capBack);
    capBackGeo.dispose();

    const capLeftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wingDepth - 0.10, L.capH, leftLenZ - 0.08, 0.024, { segments: 2, smoothness: 2.3, taper: 0.92 }));
    const capLeft = markNamedPart(makeMesh('cliff_cap_left', capLeftGeo, matAsh));
    capLeft.position.set(-L.halfTile + L.wingDepth * 0.5, L.baseH + L.wingH + L.capH * 0.5, -L.halfTile + L.wingDepth + leftLenZ * 0.5);
    animGroup.add(capLeft);
    capLeftGeo.dispose();

    const massH = L.cliffH * 0.44;
    const cornerBlobRaw = makeImplicitBlob([
        { op: 'add', pos: [0, 0, 0], r: [0.38, massH, 0.38] },
        { op: 'add', pos: [0.22, -massH * 0.25, -0.10], r: [0.26, massH * 0.68, 0.24] },
        { op: 'add', pos: [-0.10, -massH * 0.22, 0.22], r: [0.24, massH * 0.70, 0.26] },
        { op: 'add', pos: [-0.08, massH * 0.52, -0.08], r: [0.24, massH * 0.52, 0.24] },
        { op: 'sub', pos: [0.24, massH * 0.22, 0.24], r: 0.20 },
        { op: 'sub', pos: [-0.26, massH * 0.38, 0.18], r: 0.14 }
    ], { resolution: 18, blend: 0.14, noiseAmp: 0.032, noiseFreq: 4.2, creaseAO: 0.42, seed: 41 });
    const cornerMassGeo = bakeConvexEdgeHighlight(makeFaceted(cornerBlobRaw));
    const cornerMass = markNamedPart(makeMesh('cliff_corner_massif', cornerMassGeo, matBasalt));
    cornerMass.position.set(-0.54, L.baseH + L.wingH * 0.72, -0.54);
    animGroup.add(cornerMass);
    cornerMassGeo.dispose();

    const makeHexPoints = (rHex) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
            pts.push([Math.cos(a) * rHex, Math.sin(a) * rHex]);
        }
        return pts;
    };

    const columnSpecs = [
        { x: -0.18, z: -0.18, rCol: 0.15, h: L.cliffH * 0.58, tiltX: 0.03, tiltZ: -0.02 },
        { x: 0.16, z: -0.24, rCol: 0.14, h: L.cliffH * 0.44, tiltX: -0.02, tiltZ: 0.03 },
        { x: -0.24, z: 0.16, rCol: 0.14, h: L.cliffH * 0.48, tiltX: 0.03, tiltZ: 0.02 },
        { x: 0.56, z: -0.28, rCol: 0.13, h: L.cliffH * 0.68, tiltX: -0.02, tiltZ: -0.02 },
        { x: -0.28, z: 0.58, rCol: 0.13, h: L.cliffH * 0.64, tiltX: 0.02, tiltZ: 0.03 },
        { x: -0.78, z: -0.76, rCol: 0.15, h: L.cliffH * 0.92, tiltX: -0.03, tiltZ: 0.02 },
        { x: 0.72, z: -0.74, rCol: 0.14, h: L.cliffH * 0.78, tiltX: 0.02, tiltZ: -0.03 },
        { x: -0.74, z: 0.70, rCol: 0.14, h: L.cliffH * 0.74, tiltX: -0.02, tiltZ: 0.02 }
    ];
    for (let i = 0; i < columnSpecs.length; i++) {
        const c = columnSpecs[i];
        const colGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPoints(c.rCol), c.h, 0.014, { axis: 'y', cornerRadius: 0.014 }));
        const colMesh = markNamedPart(makeMesh(`basalt_column_${i + 1}`, colGeo, i % 2 === 0 ? matColumn : matBasalt));
        colMesh.position.set(c.x, L.baseH * 0.55 + c.h * 0.5, c.z);
        colMesh.rotation.set(c.tiltX, (i * 0.52) % Math.PI, c.tiltZ);
        animGroup.add(colMesh);
        colGeo.dispose();
    }

    const flagSpecs = [
        { x: 0.36, z: 0.36, w: 0.52, d: 0.48, h: 0.068, yaw: 0.12, hasRune: true },
        { x: 0.74, z: 0.68, w: 0.36, d: 0.38, h: 0.056, yaw: -0.18, hasRune: false },
        { x: 0.76, z: 0.16, w: 0.34, d: 0.36, h: 0.052, yaw: 0.24, hasRune: false },
        { x: 0.16, z: 0.74, w: 0.38, d: 0.34, h: 0.060, yaw: -0.08, hasRune: false }
    ];
    for (let i = 0; i < flagSpecs.length; i++) {
        const f = flagSpecs[i];
        const flagGeo = bakeConvexEdgeHighlight(makeRoundedBox(f.w, f.h, f.d, 0.016, 2, 2.4));
        const flagMesh = markNamedPart(makeMesh(`walk_flagstone_${i + 1}`, flagGeo, i === 0 ? matAsh : matColumn));
        flagMesh.position.set(f.x, L.baseH + f.h * 0.5 - 0.014, f.z);
        flagMesh.rotation.y = f.yaw;
        animGroup.add(flagMesh);
        flagGeo.dispose();

        if (f.hasRune) {
            mountSurfaceDecal('corner_rune_decal', flagMesh, matRuneDecal, [0.28, 0.28], {
                face: '+y',
                shape: 'circle',
                surfaceOffset: 0.0045
            });
        }
    }

    const backCragSpecs = [
        { x: -0.12, y: L.baseH + L.wingH + L.capH * 0.65, z: -0.78, rx: 0.22, ry: 0.16, rz: 0.15 },
        { x: -0.78, y: L.baseH + L.wingH + L.capH * 0.60, z: -0.12, rx: 0.15, ry: 0.18, rz: 0.22 },
        { x: 0.32, y: L.baseH + L.wingH + L.capH * 0.55, z: -0.72, rx: 0.20, ry: 0.14, rz: 0.16 }
    ];
    for (let i = 0; i < backCragSpecs.length; i++) {
        const b = backCragSpecs[i];
        const cragGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(1.0, {
            wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.8, scaleX: b.rx, scaleY: b.ry, scaleZ: b.rz, seed: 101 + i * 17
        })));
        const cragMesh = makeMesh(`cliff_shoulder_crag_${i + 1}`, cragGeo, matAsh);
        cragMesh.position.set(b.x, b.y, b.z);
        cragMesh.rotation.set((rand() - 0.5) * 0.1, rand() * Math.PI, (rand() - 0.5) * 0.1);
        animGroup.add(cragMesh);
        cragGeo.dispose();
    }

    const pebbleCoords = [
        [0.04, L.baseH + 0.025, 0.34, 0.075],
        [0.44, L.baseH + 0.022, 0.02, 0.068],
        [0.62, L.baseH + 0.024, 0.86, 0.062],
        [-0.56, L.baseH + L.wingH + L.capH + 0.025, 0.34, 0.085]
    ];
    for (let i = 0; i < pebbleCoords.length; i++) {
        const [px, py, pz, rPebble] = pebbleCoords[i];
        const pebGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rPebble, {
            wSeg: 7, hSeg: 5, amp: 0.18, freq: 3.1, scaleX: 1.2, scaleY: 0.7, scaleZ: 1.0, seed: 211 + i * 13
        })));
        const peb = makeMesh(`cinder_pebble_${i + 1}`, pebGeo, i % 2 === 0 ? matColumn : matAsh);
        peb.position.set(px, py, pz);
        peb.rotation.y = i * 1.15;
        animGroup.add(peb);
        pebGeo.dispose();
    }

    if (L.hasLavaFissures) {
        const floorVeinPts = [
            [-0.14, L.baseH + 0.012, -0.14],
            [0.08, L.baseH + 0.014, 0.06],
            [0.36, L.baseH + 0.012, 0.04],
            [0.64, L.baseH + 0.012, -0.06]
        ];
        const floorVein1 = markNamedPart(makeMesh(
            'lava_fissure_floor_1',
            makeTaperedTube(floorVeinPts, [0.055, 0.048, 0.036, 0.022], 14, 6, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 1, 0] }),
            matLava,
            false
        ));
        animGroup.add(floorVein1);

        const floorVeinPts2 = [
            [-0.12, L.baseH + 0.012, -0.12],
            [-0.04, L.baseH + 0.014, 0.22],
            [0.06, L.baseH + 0.012, 0.54],
            [-0.06, L.baseH + 0.012, 0.84]
        ];
        const floorVein2 = markNamedPart(makeMesh(
            'lava_fissure_floor_2',
            makeTaperedTube(floorVeinPts2, [0.052, 0.042, 0.032, 0.020], 14, 6, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 1, 0] }),
            matLava,
            false
        ));
        animGroup.add(floorVein2);

        const cliffVeinPts = [
            [-0.36, L.baseH + L.wingH * 0.92, -0.22],
            [-0.24, L.baseH + L.wingH * 0.58, -0.18],
            [-0.16, L.baseH + L.wingH * 0.24, -0.14],
            [-0.14, L.baseH + 0.02, -0.14]
        ];
        const cliffVein = markNamedPart(makeMesh(
            'lava_fissure_cliff',
            makeTaperedTube(cliffVeinPts, [0.024, 0.040, 0.046, 0.054], 12, 6, { profile: 'round' }),
            matLava,
            false
        ));
        animGroup.add(cliffVein);

        const crustSpecs = [
            [0.24, L.baseH + 0.024, -0.06, 0.22, 0.042, 0.09, 0.28],
            [-0.08, L.baseH + 0.024, 0.42, 0.09, 0.044, 0.24, -0.16],
            [0.54, L.baseH + 0.022, -0.12, 0.18, 0.038, 0.08, -0.22]
        ];
        for (let i = 0; i < crustSpecs.length; i++) {
            const [cx, cy, cz, cw, ch, cd, ry] = crustSpecs[i];
            const crustGeo = bakeConvexEdgeHighlight(makeRoundedBox(cw, ch, cd, 0.010, 1, 2.4));
            const crust = makeMesh(`lava_crust_rim_${i + 1}`, crustGeo, matColumn);
            crust.position.set(cx, cy, cz);
            crust.rotation.y = ry;
            animGroup.add(crust);
            crustGeo.dispose();
        }
    }

    if (L.hasObsidianSpires) {
        const spireSpecs = [
            { x: -0.52, y: L.baseH + L.wingH + L.capH * 0.35, z: -0.52, rSpire: 0.14, h: 0.56, rx: 0.12, rz: -0.14 },
            { x: -0.34, y: L.baseH + L.wingH + L.capH * 0.28, z: -0.66, rSpire: 0.10, h: 0.42, rx: -0.16, rz: -0.22 },
            { x: -0.68, y: L.baseH + L.wingH + L.capH * 0.25, z: -0.32, rSpire: 0.09, h: 0.36, rx: 0.20, rz: 0.12 }
        ];
        for (let i = 0; i < spireSpecs.length; i++) {
            const sp = spireSpecs[i];
            const spireGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(sp.rSpire, sp.h, 5)));
            const spire = markNamedPart(makeMesh(`obsidian_spire_${i + 1}`, spireGeo, matObsidian));
            spire.position.set(sp.x, sp.y + sp.h * 0.38, sp.z);
            spire.rotation.set(sp.rx, i * 0.85, sp.rz);
            animGroup.add(spire);
            spireGeo.dispose();
        }

        const ventRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPoints(0.14), 0.09, 0.014, { axis: 'y', cornerRadius: 0.016 }));
        const ventRing = markNamedPart(makeMesh('fumarole_vent_collar', ventRingGeo, matColumn));
        ventRing.position.set(-0.60, L.baseH + L.wingH + L.capH + 0.025, 0.12);
        animGroup.add(ventRing);
        ventRingGeo.dispose();

        const ventCoreGeo = makeFaceted(new THREE.CylinderGeometry(0.075, 0.085, 0.04, 6));
        const ventCore = makeMesh('fumarole_vent_core', ventCoreGeo, matLava, false);
        ventCore.position.set(-0.60, L.baseH + L.wingH + L.capH + 0.068, 0.12);
        animGroup.add(ventCore);
        ventCoreGeo.dispose();
    }

    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_front', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('tile_center', animGroup, [0.36, L.baseH + 0.054, 0.36], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });

    addAutoCollider(basePlinth, { name: 'col_base_floor', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([cliffBack, capBack], { name: 'col_cliff_back', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([cliffLeft, capLeft], { name: 'col_cliff_left', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}