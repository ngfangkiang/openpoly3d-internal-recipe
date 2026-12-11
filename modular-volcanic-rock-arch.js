// Asset: modular_volcanic_rock_arch | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Sculpted modular volcanic basalt arch with hex columns, obsidian crystal spire, magma fissures & iron brazier.
// Rigid static diorama (walkthrough 3-box collider layout + modular snap_left / snap_right sockets).

export const meta = {
    id: 'modular_volcanic_rock_arch',
    name: 'Modular Volcanic Rock Arch',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.6, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_arch_snap', 'walkthrough_passage', 'volcanic_biome'],
    sceneTags: ['volcanic', 'lava', 'rock', 'arch', 'modular', 'basalt', 'obsidian', 'biome'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_magma', options: ['obsidian_magma', 'ash_basalt', 'sulfur_vent'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.6, max: 4.0, step: 0.2 },
        archSpan: { type: 'number', group: 'proportion', default: 3.2, min: 2.4, max: 4.0, step: 0.4 },
        hasCrystalSpire: { type: 'boolean', group: 'structure', default: true },
        hasLavaFissures: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Obsidian Magma Arch', values: { colorway: 'obsidian_magma', accentColor: '', archHeight: 3.2, archSpan: 3.2, hasCrystalSpire: true, hasLavaFissures: true, nightMode: false } },
        compact_min: { label: 'Compact Basalt Gate', values: { colorway: 'ash_basalt', accentColor: '', archHeight: 2.6, archSpan: 2.4, hasCrystalSpire: false, hasLavaFissures: false, nightMode: false } },
        grand_max: { label: 'Grand Caldera Span', values: { colorway: 'obsidian_magma', accentColor: '#FF5722', archHeight: 4.0, archSpan: 4.0, hasCrystalSpire: true, hasLavaFissures: true, nightMode: false } },
        night_or_state: { label: 'Glowing Magma Night', values: { colorway: 'obsidian_magma', accentColor: '#FF6B1A', archHeight: 3.4, archSpan: 3.2, hasCrystalSpire: true, hasLavaFissures: true, nightMode: true } },
        alt_silhouette: { label: 'Sulfur Vent Archway', values: { colorway: 'sulfur_vent', accentColor: '#D4FF2A', archHeight: 3.0, archSpan: 3.6, hasCrystalSpire: false, hasLavaFissures: true, nightMode: false } }
    },
    relatedAssets: ['volcanic_basalt_pillar_cluster', 'magma_fissure_bridge', 'obsidian_rune_shrine', 'lava_cauldron_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeStrutBetween, registerStyleUpdater, registerMaterialEffect,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_magma', 'ash_basalt', 'sulfur_vent'], 'obsidian_magma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 2.6, 4.0, 3.2);
    const archSpan = clamp(options.archSpan, 2.4, 4.0, 3.2);
    const hasCrystalSpire = options.hasCrystalSpire !== undefined ? Boolean(options.hasCrystalSpire) : true;
    const hasLavaFissures = options.hasLavaFissures !== undefined ? Boolean(options.hasLavaFissures) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, archSpan, hasCrystalSpire, hasLavaFissures, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_magma: { rock: '#3B3942', darkRock: '#26242C', ash: '#5A5560', obsidian: '#1E1B28', iron: '#383C45', magma: '#FF6B1A' },
        ash_basalt: { rock: '#585A62', darkRock: '#3B3D45', ash: '#7C7D84', obsidian: '#2A2E38', iron: '#444852', magma: '#FF9E2C' },
        sulfur_vent: { rock: '#48453E', darkRock: '#302D27', ash: '#7E765A', obsidian: '#252620', iron: '#3E3C35', magma: '#C8E628' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_magma;
    const magmaHex = resolveHex(accentColor, pal.magma);

    const L = strictLayout({
        archH: archHeight,
        archW: archSpan,
        halfSpan: archSpan * 0.5,
        archD: 1.24,
        pierW: Math.max(0.68, archSpan * 0.24),
        pierCenterX: archSpan * 0.5 - Math.max(0.68, archSpan * 0.24) * 0.52,
        clearW: archSpan - Math.max(0.68, archSpan * 0.24) * 2.0,
        clearH: archHeight * 0.72,
        plinthH: 0.22,
        crownY: archHeight - 0.36
    });

    const matRock = makeMat('mat_basalt_primary', 'stone_mineral', {
        color: pal.rock, roughness: 0.90, metalness: 0.03,
        aoYRange: [0, L.archH], weathering: roleProfile.weatheringPreset
    });
    const matDarkRock = makeMat('mat_basalt_trim', 'stone_mineral', {
        color: pal.darkRock, roughness: 0.84, metalness: 0.05,
        aoYRange: [0, L.archH], weathering: roleProfile.weatheringPreset
    });
    const matAsh = makeMat('mat_ash_crust', 'secondary_trim', {
        color: pal.ash, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.archH]
    });
    const matObsidian = makeMat('mat_obsidian_crystal', 'primary_surface', {
        color: pal.obsidian, roughness: 0.14, metalness: 0.24,
        hdrMetalness: 0.45, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.12
    });
    const matIron = makeMat('mat_iron_hardware', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matMagma = makeMat('mat_magma_core', 'emissive_core', {
        color: magmaHex, roughness: 0.16, metalness: 0.04,
        emissive: magmaHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.42,
        nightEmissive: magmaHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matMagma, { pulseHz: 0.55, pulseAmpRange: [0.82, 1.18] });

    const matRuneDecal = makeCanvasDecal('mat_volcanic_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = magmaHex;
        ctx.lineWidth = 14;
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, h * 0.14);
        ctx.lineTo(w * 0.82, cy);
        ctx.lineTo(cx, h * 0.86);
        ctx.lineTo(w * 0.18, cy);
        ctx.closePath();
        ctx.stroke();

        ctx.strokeStyle = '#FFF0CC';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(cx, h * 0.28);
        ctx.lineTo(w * 0.66, cy);
        ctx.lineTo(cx, h * 0.72);
        ctx.lineTo(w * 0.34, cy);
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = magmaHex;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.085, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 512, roughness: 0.35, metalness: 0.05, transparent: true, alphaTest: 0.2,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.30,
        nightEmissive: magmaHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_magma;
        const mHex = rHex(applied.accentColor, p.magma);
        if (matByName.mat_basalt_primary) matByName.mat_basalt_primary.color.set(p.rock);
        if (matByName.mat_basalt_trim) matByName.mat_basalt_trim.color.set(p.darkRock);
        if (matByName.mat_ash_crust) matByName.mat_ash_crust.color.set(p.ash);
        if (matByName.mat_obsidian_crystal) matByName.mat_obsidian_crystal.color.set(p.obsidian);
        if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.iron);
        if (matByName.mat_magma_core) {
            matByName.mat_magma_core.color.set(mHex);
            setDayEmissive(matByName.mat_magma_core, mHex, 0.42);
            setNightEmissive(matByName.mat_magma_core, mHex, 1.55);
        }
        if (matByName.mat_volcanic_rune_decal) {
            setDayEmissive(matByName.mat_volcanic_rune_decal, mHex, 0.30);
            setNightEmissive(matByName.mat_volcanic_rune_decal, mHex, 1.35);
        }
    });

    // 1. Primary Sculpted Volcanic Rock Arch via makeImplicitBlob (faceted chiseled basalt)
    const px = L.pierCenterX;
    const hMid = L.archH * 0.56;
    const hShoulder = L.archH * 0.80;
    const hTop = L.crownY;
    const rPier = Math.min(0.42, L.pierW * 0.54);
    const rCrown = Math.min(0.36, L.pierW * 0.46);

    const archPrimitives = [
        { op: 'add', a: [-px * 1.02, 0.16, 0.02], b: [-px * 0.96, hMid, -0.02], r: [rPier * 1.15, rPier * 0.94] },
        { op: 'add', a: [-px * 0.96, hMid, -0.02], b: [-px * 0.54, hShoulder, 0.03], r: [rPier * 0.94, rCrown * 1.06] },
        { op: 'add', a: [-px * 0.54, hShoulder, 0.03], b: [0.02, hTop, 0.0], r: [rCrown * 1.06, rCrown * 1.12] },
        { op: 'add', a: [0.02, hTop, 0.0], b: [px * 0.56, hShoulder * 0.98, -0.02], r: [rCrown * 1.12, rCrown * 1.02] },
        { op: 'add', a: [px * 0.56, hShoulder * 0.98, -0.02], b: [px * 0.96, hMid, 0.02], r: [rCrown * 1.02, rPier * 0.96] },
        { op: 'add', a: [px * 0.96, hMid, 0.02], b: [px * 1.02, 0.16, -0.02], r: [rPier * 0.96, rPier * 1.16] },
        { op: 'add', pos: [-px * 0.82, hShoulder * 0.94, -0.14], r: rCrown * 0.72 },
        { op: 'add', pos: [px * 0.78, hShoulder * 0.88, 0.14], r: rCrown * 0.68 },
        { op: 'sub', pos: [0, L.clearH * 0.54, 0], r: Math.min(L.clearW * 0.36, L.clearH * 0.42) },
        { op: 'sub', pos: [-px * 0.28, L.clearH * 0.78, 0.24], r: 0.24 },
        { op: 'sub', pos: [px * 0.26, L.clearH * 0.75, -0.24], r: 0.22 }
    ];
    const archRawGeo = makeImplicitBlob(archPrimitives, { resolution: 24, blend: 0.22, noiseAmp: 0.032, noiseFreq: 2.1, seed: 107 });
    const archGeo = bakeConvexEdgeHighlight(makeFaceted(archRawGeo), 0.16, 0.34);
    const archMain = markNamedPart(makeMesh('volcanic_arch_body', archGeo, matRock));
    animGroup.add(archMain);
    archGeo.dispose();

    // 2. Modular 2m-Friendly Snap Plinths & Stepped Threshold Pavers
    const plinthW = L.pierW + 0.16;
    const plinthGeo = makeRoundedBox(plinthW, L.plinthH, L.archD, 0.022, { segments: 1, smoothness: 2.4, flatAxes: ['x'] });
    const capGeo = makeRoundedBox(plinthW - 0.06, 0.08, L.archD - 0.08, 0.016, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pxCenter = sgn * (L.halfSpan - plinthW * 0.5);
        const plinth = markNamedPart(makeMesh(`arch_base_plinth_${tag}`, plinthGeo, matDarkRock));
        plinth.position.set(pxCenter, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const cap = makeMesh(`arch_plinth_cap_${tag}`, capGeo, matAsh);
        cap.position.set(pxCenter, L.plinthH + 0.03, 0);
        animGroup.add(cap);
    }
    plinthGeo.dispose();
    capGeo.dispose();

    const paverCount = 3;
    const paverSpan = Math.max(0.8, L.clearW - 0.18);
    for (let i = 0; i < paverCount; i++) {
        const u = (i - 1) / 1.0;
        const pw = paverSpan * (i === 1 ? 0.38 : 0.28);
        const pd = L.archD * (i === 1 ? 0.82 : 0.70);
        const ph = i === 1 ? 0.075 : 0.060;
        const paverGeo = bakeConvexEdgeHighlight(makeRoundedBox(pw, ph, pd, 0.016, 1, 2.5));
        const paver = makeMesh(`arch_threshold_paver_${i + 1}`, paverGeo, i === 1 ? matAsh : matDarkRock);
        paver.position.set(u * (paverSpan * 0.34), ph * 0.5, (i === 1 ? 0.0 : (i === 0 ? 0.04 : -0.04)));
        paver.rotation.y = (rand() - 0.5) * 0.08;
        animGroup.add(paver);
        paverGeo.dispose();
    }

    // 3. Clustered Hexagonal Basalt Columns (Front & Back 4-View Silhouette)
    const hexPts = [];
    for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2 + Math.PI / 6;
        hexPts.push([Math.cos(a), Math.sin(a)]);
    }
    const columnSpecs = [
        { name: 'hex_col_fl_1', x: L.pierCenterX + 0.18, z: 0.38, r: 0.145, h: L.archH * 0.44, tiltX: 0.03, tiltZ: -0.04, mat: matDarkRock },
        { name: 'hex_col_fl_2', x: L.pierCenterX - 0.16, z: 0.42, r: 0.125, h: L.archH * 0.32, tiltX: 0.04, tiltZ: 0.02, mat: matAsh },
        { name: 'hex_col_bl_1', x: L.pierCenterX + 0.14, z: -0.38, r: 0.150, h: L.archH * 0.50, tiltX: -0.03, tiltZ: -0.03, mat: matDarkRock },
        { name: 'hex_col_bl_2', x: L.pierCenterX - 0.18, z: -0.40, r: 0.120, h: L.archH * 0.28, tiltX: -0.04, tiltZ: 0.03, mat: matRock },
        { name: 'hex_col_fr_1', x: -L.pierCenterX - 0.16, z: 0.36, r: 0.155, h: L.archH * 0.48, tiltX: 0.03, tiltZ: 0.04, mat: matDarkRock },
        { name: 'hex_col_fr_2', x: -L.pierCenterX + 0.18, z: 0.40, r: 0.118, h: L.archH * 0.29, tiltX: 0.05, tiltZ: -0.02, mat: matAsh },
        { name: 'hex_col_br_1', x: -L.pierCenterX - 0.14, z: -0.38, r: 0.145, h: L.archH * 0.40, tiltX: -0.03, tiltZ: 0.03, mat: matDarkRock },
        { name: 'hex_col_br_2', x: -L.pierCenterX + 0.16, z: -0.42, r: 0.122, h: L.archH * 0.34, tiltX: -0.04, tiltZ: -0.02, mat: matRock }
    ];
    for (const c of columnSpecs) {
        const clampedX = clamp(c.x, -L.halfSpan + c.r + 0.02, L.halfSpan - c.r - 0.02, c.x);
        const pts = hexPts.map(([hx, hz]) => [hx * c.r, hz * c.r]);
        const cGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, c.h, 0.014, { axis: 'y', cornerRadius: 0.010 }));
        const col = makeMesh(c.name, cGeo, c.mat);
        col.position.set(clampedX, L.plinthH * 0.5 + c.h * 0.5 - 0.04, c.z);
        col.rotation.set(c.tiltX, (rand() - 0.5) * 0.25, c.tiltZ);
        animGroup.add(col);
        cGeo.dispose();
    }

    // 4. Sculpted Keystone Rune Tablet (Front + Back Counterweight + Iron Crown Clamps)
    const keystonePts = [[-0.24, 0.24], [0.24, 0.24], [0.17, -0.22], [-0.17, -0.22]];
    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(keystonePts, 0.30, 0.018, { axis: 'z', cornerRadius: 0.016 }));
    const keystoneFront = markNamedPart(makeMesh('arch_keystone_front', keystoneGeo, matDarkRock));
    keystoneFront.position.set(0, L.crownY - 0.02, 0.24);
    animGroup.add(keystoneFront);

    const keystoneBack = markNamedPart(makeMesh('arch_keystone_back', keystoneGeo, matDarkRock));
    keystoneBack.position.set(0, L.crownY - 0.02, -0.24);
    animGroup.add(keystoneBack);
    keystoneGeo.dispose();

    mountSurfaceDecal('arch_rune_decal', keystoneFront, matRuneDecal, [0.30, 0.30], {
        face: '+z', surfaceOffset: 0.005, conformToSurface: 'auto'
    });

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.14, 0.72, 0.014, 1, 2.5));
    for (const [ci, cx] of [[1, -0.28], [2, 0.28]]) {
        const clampMesh = makeMesh(`arch_crown_clamp_${ci}`, clampGeo, matIron);
        clampMesh.position.set(cx, L.archH - 0.09, 0);
        animGroup.add(clampMesh);
    }
    clampGeo.dispose();

    // 5. Hero Asymmetry: Obsidian Crystal Spire Cluster (+X) & Suspended Iron Brazier (-X)
    if (hasCrystalSpire) {
        const spireBaseX = L.pierCenterX * 0.78;
        const spireBaseY = L.archH * 0.80;
        const spireSpecs = [
            { name: 'obsidian_spire_hero', dx: 0.0, dy: 0.0, dz: 0.02, r: 0.115, h: 0.82, rx: 0.08, rz: -0.24 },
            { name: 'obsidian_spire_mid', dx: 0.15, dy: -0.08, dz: -0.10, r: 0.085, h: 0.58, rx: -0.18, rz: -0.44 },
            { name: 'obsidian_spire_front', dx: -0.10, dy: -0.05, dz: 0.14, r: 0.075, h: 0.48, rx: 0.26, rz: -0.12 },
            { name: 'obsidian_spire_shard', dx: 0.10, dy: -0.12, dz: 0.12, r: 0.058, h: 0.36, rx: 0.22, rz: -0.52 }
        ];
        for (const sp of spireSpecs) {
            const cGeo = makeFaceted(makeLatheProfile([
                [0, 0], [sp.r * 0.78, 0.02], [sp.r, sp.h * 0.28],
                [sp.r * 0.76, sp.h * 0.74], [0, sp.h]
            ], 6));
            const shard = markNamedPart(makeMesh(sp.name, cGeo, matObsidian));
            shard.position.set(
                clamp(spireBaseX + sp.dx, -L.halfSpan + 0.16, L.halfSpan - 0.16, spireBaseX),
                spireBaseY + sp.dy,
                sp.dz
            );
            shard.rotation.set(sp.rx, rand() * Math.PI, sp.rz);
            animGroup.add(shard);
            cGeo.dispose();
        }

        // Right-side forged iron bracket + hanging volcanic ember brazier (zero floating)
        const bx = -L.pierCenterX + L.pierW * 0.36;
        const by = L.clearH * 0.82;
        const bz = 0.26;
        const bracketMesh = markNamedPart(makeMesh('brazier_iron_bracket', bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.065, 0.075, 0.012, 1, 2.5)), matIron));
        bracketMesh.position.set(bx + 0.08, by, bz);
        animGroup.add(bracketMesh);

        const bowlX = bx + 0.20;
        const bowlY = by - 0.34;
        const bowlGeo = makeLatheProfile([
            [0, -0.08], [0.06, -0.07], [0.13, 0.0], [0.15, 0.07], [0.12, 0.08], [0.08, 0.02], [0, 0.02]
        ], 12);
        const bowl = markNamedPart(makeMesh('brazier_iron_bowl', bowlGeo, matIron));
        bowl.position.set(bowlX, bowlY, bz);
        animGroup.add(bowl);
        bowlGeo.dispose();

        makeStrutBetween('brazier_chain_l', [bowlX, by - 0.01, bz], [bowlX - 0.11, bowlY + 0.05, bz], 0.014, matIron, { embed: 0.02, parent: animGroup });
        makeStrutBetween('brazier_chain_r', [bowlX, by - 0.01, bz], [bowlX + 0.11, bowlY + 0.05, bz], 0.014, matIron, { embed: 0.02, parent: animGroup });

        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.082, 0));
        const ember = markNamedPart(makeMesh('brazier_ember_core', emberGeo, matMagma, false));
        ember.position.set(bowlX, bowlY + 0.075, bz);
        ember.scale.set(1.0, 0.72, 1.0);
        animGroup.add(ember);
        emberGeo.dispose();
    }

    // 6. Glowing Magma Fissures, Floor Channels & Soffit Slag Teeth
    if (hasLavaFissures) {
        const fissureLGeo = makeTaperedTube([
            [L.pierCenterX - 0.06, L.plinthH + 0.06, 0.30],
            [L.pierCenterX - 0.14, L.archH * 0.42, 0.32],
            [L.pierCenterX * 0.74, L.archH * 0.68, 0.28],
            [L.pierCenterX * 0.42, L.archH * 0.82, 0.24]
        ], [0.055, 0.045, 0.036, 0.022], 14, 6, { profile: 'd_trim', normalHint: [0, 0, 1] });
        const fissureL = markNamedPart(makeMesh('magma_fissure_front_l', fissureLGeo, matMagma, false));
        animGroup.add(fissureL);
        fissureLGeo.dispose();

        const fissureRGeo = makeTaperedTube([
            [-L.pierCenterX + 0.05, L.plinthH + 0.08, -0.30],
            [-L.pierCenterX + 0.12, L.archH * 0.45, -0.32],
            [-L.pierCenterX * 0.70, L.archH * 0.70, -0.27],
            [-L.pierCenterX * 0.36, L.archH * 0.83, -0.22]
        ], [0.052, 0.042, 0.034, 0.020], 14, 6, { profile: 'd_trim', normalHint: [0, 0, -1] });
        const fissureR = markNamedPart(makeMesh('magma_fissure_back_r', fissureRGeo, matMagma, false));
        animGroup.add(fissureR);
        fissureRGeo.dispose();

        const poolGeo = makeRoundedBox(0.22, 0.032, L.archD * 0.56, 0.010, 1, 2.4);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pool = makeMesh(`magma_channel_${tag}`, poolGeo, matMagma, false);
            pool.position.set(sgn * (L.clearW * 0.5 - 0.14), 0.022, 0);
            animGroup.add(pool);
        }
        poolGeo.dispose();

        const fangSpecs = [
            { name: 'soffit_slag_fang_1', x: -0.26, z: 0.06, r: 0.068, h: 0.26 },
            { name: 'soffit_slag_fang_2', x: 0.04, z: -0.08, r: 0.058, h: 0.22 },
            { name: 'soffit_slag_fang_3', x: 0.30, z: 0.04, r: 0.064, h: 0.24 }
        ];
        for (const f of fangSpecs) {
            const fGeo = makeFaceted(makeLatheProfile([[0, -f.h], [f.r * 0.52, -f.h * 0.45], [f.r, 0.04], [0, 0.06]], 6));
            const fang = makeMesh(f.name, fGeo, matDarkRock);
            fang.position.set(f.x, L.crownY - 0.26, f.z);
            animGroup.add(fang);
            fGeo.dispose();
        }
    }

    // 7. Grounded Volcanic Scree Boulders (Front & Back Roots)
    const screeSpecs = [
        { x: L.pierCenterX - 0.26, z: 0.46, r: 0.14, sx: 1.2, sy: 0.72, sz: 0.95 },
        { x: -L.pierCenterX + 0.24, z: 0.48, r: 0.13, sx: 1.1, sy: 0.68, sz: 1.05 },
        { x: L.pierCenterX - 0.22, z: -0.46, r: 0.15, sx: 1.15, sy: 0.75, sz: 0.92 },
        { x: -L.pierCenterX + 0.26, z: -0.48, r: 0.12, sx: 1.08, sy: 0.70, sz: 1.0 }
    ];
    for (let i = 0; i < screeSpecs.length; i++) {
        const sc = screeSpecs[i];
        const bGeo = makeFaceted(makeSmoothBlob(sc.r, { wSeg: 6, hSeg: 5, amp: 0.16, scaleX: sc.sx, scaleY: sc.sy, scaleZ: sc.sz, seed: 300 + i }));
        const rock = makeMesh(`volcanic_scree_${i + 1}`, bGeo, i % 2 === 0 ? matRock : matAsh);
        rock.position.set(clamp(sc.x, -L.halfSpan + 0.16, L.halfSpan - 0.16, sc.x), sc.r * sc.sy * 0.68, sc.z);
        animGroup.add(rock);
        bGeo.dispose();
    }

    // 8. Modular Snap Sockets & Walkthrough 3-Box Colliders
    addSocket('snap_left', animGroup, [-L.halfSpan, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall', 'prop_small'] });
    addSocket('snap_right', animGroup, [L.halfSpan, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall', 'prop_small'] });
    addSocket('front_entry', animGroup, [0, 0, L.archD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.archH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'terrain',
        center: [L.pierCenterX, L.archH * 0.45, 0],
        halfExtents: [L.pierW * 0.52, L.archH * 0.45, L.archD * 0.48]
    });
    addCollider({
        name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'terrain',
        center: [-L.pierCenterX, L.archH * 0.45, 0],
        halfExtents: [L.pierW * 0.52, L.archH * 0.45, L.archD * 0.48]
    });
    addCollider({
        name: 'col_arch_lintel', type: 'box', parentNode: animGroup, layer: 'terrain',
        center: [0, L.archH - 0.40, 0],
        halfExtents: [L.halfSpan * 0.96, 0.40, L.archD * 0.44]
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}