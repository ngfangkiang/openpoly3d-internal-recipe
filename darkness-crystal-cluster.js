// Asset: darkness_crystal_cluster | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi dark obsidian crystal cluster on chiseled volcanic basalt crag
// Features localized emissive void veins, circular rune tablet decal, and optional orbiting shards

export const meta = {
    id: 'darkness_crystal_cluster',
    name: 'Darkness Crystal Cluster',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bioluminescent_veins', 'orbiting_shards', 'equippable_sockets'],
    sceneTags: ['crystal', 'darkness', 'obsidian', 'volcanic', 'fantasy', 'rock', 'scatter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'void_amethyst', options: ['void_amethyst', 'crimson_abyss', 'eclipse_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        crystalHeight: { type: 'number', group: 'proportion', default: 1.25, min: 0.85, max: 1.75, step: 0.15 },
        clusterCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasFloatingShards: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Void Amethyst Cluster', values: { colorway: 'void_amethyst', accentColor: '', crystalHeight: 1.25, clusterCount: 5, hasFloatingShards: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Dormant Shard Outcrop', values: { colorway: 'void_amethyst', accentColor: '', crystalHeight: 0.85, clusterCount: 3, hasFloatingShards: false, nightMode: false, scale: 0.75 } },
        grand_max: { label: 'Abyssal Spire Monolith', values: { colorway: 'crimson_abyss', accentColor: '', crystalHeight: 1.75, clusterCount: 7, hasFloatingShards: true, nightMode: false, scale: 1.35 } },
        night_or_state: { label: 'Awakened Void Pulse', values: { colorway: 'eclipse_teal', accentColor: '#00E5FF', crystalHeight: 1.35, clusterCount: 6, hasFloatingShards: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Grounded Obsidian Reef', values: { colorway: 'crimson_abyss', accentColor: '#FF3B6B', crystalHeight: 1.45, clusterCount: 6, hasFloatingShards: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['volcanic_obsidian_arch', 'abyssal_rune_obelisk', 'void_crystal_staff', 'glowing_magma_boulder'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob,
        makeImplicitBlob, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['void_amethyst', 'crimson_abyss', 'eclipse_teal'], 'void_amethyst');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const crystalHeight = clamp(options.crystalHeight, 0.85, 1.75, 1.25);
    const clusterCount = clampInt(options.clusterCount, 3, 7, 5);
    const hasFloatingShards = options.hasFloatingShards !== undefined ? Boolean(options.hasFloatingShards) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.35, 1.0);

    setAppliedOptions({ colorway, accentColor, crystalHeight, clusterCount, hasFloatingShards, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        void_amethyst: { crystal: '#2D1A47', crystalDeep: '#1D1130', basalt: '#282632', crust: '#1D1B24', metal: '#5C506E', glow: '#A855F7' },
        crimson_abyss: { crystal: '#3B1626', crystalDeep: '#240D18', basalt: '#2B2428', crust: '#1D181B', metal: '#73554A', glow: '#FF3B6B' },
        eclipse_teal: { crystal: '#152E3D', crystalDeep: '#0D1E29', basalt: '#222A30', crust: '#171E24', metal: '#4B6370', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.void_amethyst;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        clusterCount,
        hasFloatingShards,
        rBase: 0.66 * S,
        plinthH: 0.16 * S,
        cragH: 0.34 * S,
        heroH: crystalHeight * S,
        rHero: 0.21 * S,
        heroBaseY: 0.18 * S,
        heroTopY: (0.18 + crystalHeight) * S,
        rOrbit: 0.44 * S,
        orbitY: (0.18 + crystalHeight * 0.74) * S,
        tabletW: 0.28 * S,
        tabletH: 0.32 * S,
        tabletD: 0.09 * S
    });

    const matBasalt = makeMat('mat_dark_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.90, metalness: 0.03,
        microKind: 'stone', weathering: roleProfile.weatheringPreset,
        aoMode: 'cool', aoBottom: 0.46, aoTop: 1.0
    });
    const matCrust = makeMat('mat_dark_crust', 'secondary_trim', {
        color: pal.crust, roughness: 0.80, metalness: 0.06,
        microKind: 'stone', aoMode: 'cool', aoBottom: 0.50, aoTop: 1.0
    });
    const matCrystal = makeMat('mat_dark_crystal', 'primary_surface', {
        color: pal.crystal, roughness: 0.14, metalness: 0.28, hdrMetalness: 0.48,
        clearcoat: 0.72, clearcoatRoughness: 0.10,
        aoMode: 'cool', aoBottom: 0.54, aoTop: 1.06
    });
    const matCrystalDeep = makeMat('mat_dark_crystal_deep', 'primary_surface', {
        color: pal.crystalDeep, roughness: 0.18, metalness: 0.24, hdrMetalness: 0.42,
        clearcoat: 0.60, clearcoatRoughness: 0.14,
        aoMode: 'cool', aoBottom: 0.50, aoTop: 1.04
    });
    const matMetal = makeMat('mat_dark_iron_band', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal', aoMode: 'cool', aoBottom: 0.58, aoTop: 1.0
    });
    const matCore = makeMat('mat_void_vein_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.55, pulseAmpRange: [0.75, 1.25] });

    const runeDecalMat = makeCanvasDecal('mat_void_rune_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.42;
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#181422';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.032;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.lineWidth = w * 0.022;
        ctx2d.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * rad * 0.72;
            const py = cy + Math.sin(a) * rad * 0.72;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - rad * 0.42);
        ctx2d.lineTo(cx + rad * 0.24, cy);
        ctx2d.lineTo(cx, cy + rad * 0.42);
        ctx2d.lineTo(cx - rad * 0.24, cy);
        ctx2d.closePath();
        ctx2d.fill();
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.void_amethyst;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dark_basalt) matByName.mat_dark_basalt.color.set(p.basalt);
        if (matByName.mat_dark_crust) matByName.mat_dark_crust.color.set(p.crust);
        if (matByName.mat_dark_crystal) matByName.mat_dark_crystal.color.set(p.crystal);
        if (matByName.mat_dark_crystal_deep) matByName.mat_dark_crystal_deep.color.set(p.crystalDeep);
        if (matByName.mat_dark_iron_band) matByName.mat_dark_iron_band.color.set(p.metal);
        if (matByName.mat_void_vein_core) {
            matByName.mat_void_vein_core.color.set(g);
            setDayEmissive(matByName.mat_void_vein_core, g, 0.35);
            setNightEmissive(matByName.mat_void_vein_core, g, 1.65);
        }
        if (matByName.mat_void_rune_decal) {
            setDayEmissive(matByName.mat_void_rune_decal, g, 0.22);
            setNightEmissive(matByName.mat_void_rune_decal, g, 0.95);
        }
    });

    const makeCrystalSpireGeo = (rBot, hTotal, sides, tipRatio, waistBulge) => {
        const rMid = rBot * waistBulge;
        const rShoulder = rBot * 0.92;
        const hShoulder = hTotal * (1 - tipRatio);
        const raw = makeLatheProfile([
            [0, 0],
            [rBot * 0.94, 0],
            [rBot, hTotal * 0.08],
            [rMid, hShoulder * 0.55],
            [rShoulder, hShoulder],
            [rShoulder * 0.42, hTotal * (1 - tipRatio * 0.42)],
            [0, hTotal]
        ], sides, null, 45);
        const faceted = makeFaceted(raw, true);
        return bakeConvexEdgeHighlight(faceted, 0.22, 0.35);
    };

    const basePlinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rBase * 1.04, 0],
        [L.rBase * 0.98, L.plinthH * 0.48],
        [L.rBase * 0.88, L.plinthH],
        [0, L.plinthH]
    ], 8), true), 0.14);
    const basePlinth = markNamedPart(makeMesh('basalt_plinth_skirt', basePlinthGeo, matCrust));
    basePlinth.position.set(0, 0, 0);
    animGroup.add(basePlinth);

    const cragBlobRaw = makeImplicitBlob([
        { op: 'add', pos: [0, 0.18 * S, 0], r: [0.50 * S, 0.24 * S, 0.48 * S] },
        { op: 'add', pos: [0.24 * S, 0.16 * S, 0.16 * S], r: [0.30 * S, 0.20 * S, 0.28 * S] },
        { op: 'add', pos: [-0.26 * S, 0.19 * S, -0.14 * S], r: [0.32 * S, 0.23 * S, 0.30 * S] },
        { op: 'add', pos: [0.06 * S, 0.15 * S, -0.28 * S], r: [0.28 * S, 0.19 * S, 0.26 * S] },
        { op: 'sub', pos: [0.10 * S, 0.34 * S, 0.24 * S], r: 0.13 * S }
    ], { resolution: 22, blend: 0.14 * S, noiseAmp: 0.025 * S, noiseFreq: 3.2, creaseAO: 0.35, seed: 42 });
    cragBlobRaw.computeBoundingBox();
    const cragMinY = cragBlobRaw.boundingBox ? cragBlobRaw.boundingBox.min.y : 0;
    cragBlobRaw.translate(0, Math.max(0, 0.04 * S - cragMinY), 0);
    const cragGeo = bakeConvexEdgeHighlight(makeFaceted(cragBlobRaw, true), 0.15);
    const cragMesh = markNamedPart(makeMesh('basalt_crag_mound', cragGeo, matBasalt));
    animGroup.add(cragMesh);

    const anchorSpecs = [
        { name: 'basalt_anchor_fl', pos: [-0.40 * S, 0.11 * S, 0.28 * S], r: 0.21 * S, sx: 1.25, sy: 0.78, sz: 1.05, rotY: 0.45 },
        { name: 'basalt_anchor_br', pos: [0.42 * S, 0.13 * S, -0.26 * S], r: 0.23 * S, sx: 1.15, sy: 0.88, sz: 1.20, rotY: -0.62 },
        { name: 'basalt_anchor_rear', pos: [-0.12 * S, 0.14 * S, -0.44 * S], r: 0.20 * S, sx: 1.30, sy: 0.84, sz: 0.96, rotY: 0.18 }
    ];
    for (const a of anchorSpecs) {
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(a.r, {
            wSeg: 8, hSeg: 6, amp: 0.14, scaleX: a.sx, scaleY: a.sy, scaleZ: a.sz
        }), true), 0.14);
        const bMesh = makeMesh(a.name, bGeo, matBasalt);
        bMesh.position.set(a.pos[0], a.pos[1], a.pos[2]);
        bMesh.rotation.set((rand() - 0.5) * 0.08, a.rotY, (rand() - 0.5) * 0.08);
        animGroup.add(bMesh);
    }

    const heroCrystalGeo = makeCrystalSpireGeo(L.rHero, L.heroH, 6, 0.26, 1.08);
    const heroCrystal = markNamedPart(makeMesh('dark_crystal_hero', heroCrystalGeo, matCrystal));
    heroCrystal.position.set(-0.04 * S, L.heroBaseY, -0.02 * S);
    heroCrystal.rotation.set(0.08, 0.28, -0.10);
    animGroup.add(heroCrystal);

    const collarGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rHero * 1.24, 0],
        [L.rHero * 1.16, 0.11 * S],
        [L.rHero * 0.96, 0.16 * S],
        [0, 0.16 * S]
    ], 6), true), 0.16);
    const heroCollar = markNamedPart(makeMesh('hero_crystal_collar', collarGeo, matMetal));
    heroCollar.position.set(-0.04 * S, L.heroBaseY + 0.05 * S, -0.02 * S);
    heroCollar.rotation.set(0.08, 0.28, -0.10);
    animGroup.add(heroCollar);

    const heartGeo = makeCrystalSpireGeo(0.075 * S, 0.34 * S, 6, 0.34, 1.05);
    const heartMesh = markNamedPart(makeMesh('void_energy_heart', heartGeo, matCore, false));
    heartMesh.position.set(0.11 * S, L.heroBaseY + 0.06 * S, 0.13 * S);
    heartMesh.rotation.set(0.24, 0.55, -0.22);
    animGroup.add(heartMesh);

    const secSpireNodes = [heroCrystal];
    const goldenAngle = 2.39996;
    for (let i = 0; i < L.clusterCount; i++) {
        const ang = 0.38 + i * goldenAngle;
        const dist = (0.23 + (i % 3) * 0.055) * S;
        const hRatio = 0.52 + ((i * 37) % 10) * 0.032;
        const rSpire = (0.095 + ((i + 1) % 3) * 0.022) * S;
        const hSpire = L.heroH * hRatio;
        const sGeo = makeCrystalSpireGeo(rSpire, hSpire, 6, 0.28, 1.06);
        const sMat = i % 2 === 0 ? matCrystalDeep : matCrystal;
        const spire = markNamedPart(makeMesh(`dark_crystal_sec_${i + 1}`, sGeo, sMat));
        const sx = Math.cos(ang) * dist;
        const sz = Math.sin(ang) * dist;
        spire.position.set(sx, L.plinthH + 0.02 * S, sz);
        const tiltAmt = 0.24 + (i % 3) * 0.11;
        spire.rotation.set(Math.sin(ang) * tiltAmt, ang + (rand() - 0.5) * 0.3, -Math.cos(ang) * tiltAmt);
        animGroup.add(spire);
        secSpireNodes.push(spire);
    }

    const veinAngles = [0.62, 2.55, 4.42];
    for (let v = 0; v < veinAngles.length; v++) {
        const va = veinAngles[v];
        const vDist = 0.30 * S;
        const vGeo = makeCrystalSpireGeo(0.034 * S, (0.22 + v * 0.04) * S, 5, 0.38, 1.0);
        const vein = makeMesh(`void_vein_shard_${v + 1}`, vGeo, matCore, false);
        vein.position.set(Math.cos(va) * vDist, L.plinthH + 0.03 * S, Math.sin(va) * vDist);
        vein.rotation.set(Math.sin(va) * 0.42, va, -Math.cos(va) * 0.42);
        animGroup.add(vein);
    }

    const budCount = L.clusterCount + 1;
    for (let b = 0; b < budCount; b++) {
        const ba = 1.15 + (b / budCount) * Math.PI * 2;
        const bDist = (0.42 + (b % 2) * 0.07) * S;
        const bGeo = makeCrystalSpireGeo(0.052 * S, (0.20 + (b % 3) * 0.06) * S, 6, 0.34, 1.04);
        const bud = makeMesh(`dark_crystal_bud_${b + 1}`, bGeo, b % 2 === 0 ? matCrystal : matCrystalDeep);
        bud.position.set(Math.cos(ba) * bDist, L.plinthH - 0.02 * S, Math.sin(ba) * bDist);
        bud.rotation.set(Math.sin(ba) * 0.54, ba + 0.4, -Math.cos(ba) * 0.54);
        animGroup.add(bud);
    }

    const tabletGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tabletW, L.tabletH, L.tabletD, 0.022 * S, 2, 2.4, 0.90), 0.14);
    const runeTablet = markNamedPart(makeMesh('basalt_rune_tablet', tabletGeo, matCrust));
    runeTablet.position.set(0.32 * S, L.plinthH + L.tabletH * 0.40, 0.38 * S);
    runeTablet.rotation.set(-0.18, 0.52, -0.05);
    animGroup.add(runeTablet);
    mountSurfaceDecal('void_rune_seal_decal', runeTablet, runeDecalMat, [L.tabletW * 0.78, L.tabletW * 0.78], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: runeTablet
    });

    const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.068 * S, {
        wSeg: 6, hSeg: 5, amp: 0.16, scaleX: 1.3, scaleY: 0.65, scaleZ: 1.0
    }), true), 0.12);
    for (const [pi, px, pz, pyRot] of [
        [1, -0.52 * S, 0.32 * S, 0.4],
        [2, 0.54 * S, 0.14 * S, 1.3],
        [3, -0.46 * S, -0.34 * S, 2.1],
        [4, 0.24 * S, -0.52 * S, 0.9]
    ]) {
        const peb = makeMesh(`obsidian_pebble_${pi}`, pebbleGeo, matCrust);
        peb.position.set(px, 0.036 * S, pz);
        peb.rotation.y = pyRot;
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    if (L.hasFloatingShards) {
        const orbitPivot = markNamedPart(mountPivotAtLocal('beacon_core_pivot', animGroup, [0, L.orbitY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.035, bobHz: 0.65 }
        }));

        const ringPts = [];
        for (let k = 0; k <= 18; k++) {
            const a = (k / 18) * Math.PI * 1.55;
            ringPts.push([Math.cos(a) * L.rOrbit, Math.sin(a * 2) * 0.025 * S, Math.sin(a) * L.rOrbit]);
        }
        const haloRingGeo = bakeConvexEdgeHighlight(makeTaperedTube(ringPts, [0.008 * S, 0.018 * S, 0.018 * S, 0.008 * S], 22, 6, {
            profile: 'd_trim', capEnds: true
        }), 0.16);
        const haloRing = markNamedPart(makeMesh('void_containment_arc', haloRingGeo, matMetal, false));
        haloRing.userData.allowFloat = true;
        orbitPivot.add(haloRing);

        const shardGeo = makeCrystalSpireGeo(0.044 * S, 0.24 * S, 6, 0.42, 1.0);
        for (let f = 0; f < 3; f++) {
            const fa = (f / 3) * Math.PI * 2 + 0.4;
            const shard = markNamedPart(makeMesh(`void_floating_shard_${f + 1}`, shardGeo, f === 0 ? matCore : matCrystal, false));
            shard.position.set(Math.cos(fa) * L.rOrbit, (f - 1) * 0.09 * S, Math.sin(fa) * L.rOrbit);
            shard.rotation.set(0.22 * Math.sin(fa), fa, -0.22 * Math.cos(fa));
            shard.userData.allowFloat = true;
            orbitPivot.add(shard);
        }
        shardGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, 0, L.rBase + 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.heroTopY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addSocket('tile_center', animGroup, [0, L.plinthH, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider([basePlinth, cragMesh, runeTablet], { name: 'col_cluster_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(secSpireNodes, { name: 'col_cluster_spires', type: 'capsule', parentNode: animGroup, layer: 'terrain' });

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