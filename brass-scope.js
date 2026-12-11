// Asset: brass_scope | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Telescoping brass optical scope with vernier turrets, leather wrap, walnut cradle, and flip-up lens cap.
export const meta = {
    id: 'brass_scope',
    name: 'Brass Scope',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'optical_scope', 'telescoping_tube'],
    sceneTags: ['brass', 'scope', 'spyglass', 'telescope', 'optics', 'steampunk', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'aged_brass', options: ['aged_brass', 'royal_copper', 'blued_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extensionRatio: { type: 'number', group: 'proportion', default: 0.65, min: 0.0, max: 1.0, step: 0.05 },
        hasLeatherWrapAndCradle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Navigator Brass Scope', values: { finish: 'aged_brass', accentColor: '', extensionRatio: 0.65, hasLeatherWrapAndCradle: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Collapsed Pocket Scope', values: { finish: 'aged_brass', accentColor: '', extensionRatio: 0.0, hasLeatherWrapAndCradle: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Observatory Scope', values: { finish: 'royal_copper', accentColor: '', extensionRatio: 1.0, hasLeatherWrapAndCradle: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Night Reticle Scope', values: { finish: 'blued_steel', accentColor: '#00E5FF', extensionRatio: 0.75, hasLeatherWrapAndCradle: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Field Copper Spyglass', values: { finish: 'royal_copper', accentColor: '#FF9E2C', extensionRatio: 0.35, hasLeatherWrapAndCradle: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['brass_pocket_compass', 'detective_magnifying_glass', 'cartographer_astrolabe', 'leather_field_satchel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['aged_brass', 'royal_copper', 'blued_steel'], 'aged_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extensionRatio = clamp(options.extensionRatio, 0.0, 1.0, 0.65);
    const hasLeatherWrapAndCradle = options.hasLeatherWrapAndCradle !== undefined ? Boolean(options.hasLeatherWrapAndCradle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ finish, accentColor, extensionRatio, hasLeatherWrapAndCradle, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: 'rare'
    });

    const PALETTES = {
        aged_brass: { metal: '#D4A24C', trim: '#3A414A', leather: '#5A3A22', wood: '#8A5A34', reticle: '#38E8C6' },
        royal_copper: { metal: '#C87A52', trim: '#363238', leather: '#4D2C1E', wood: '#6E4726', reticle: '#FF9E2C' },
        blued_steel: { metal: '#5C7088', trim: '#2A3038', leather: '#3B2F2A', wood: '#5C4430', reticle: '#00E5FF' }
    };
    const pal = PALETTES[finish] || PALETTES.aged_brass;
    const reticleHex = resolveHex(accentColor, pal.reticle);

    const L = strictLayout({
        S,
        barrelY: 0.145 * S,
        rMain: 0.048 * S,
        rOcular: 0.032 * S,
        rDraw: 0.040 * S,
        rBell: 0.064 * S,
        rTurret: 0.025 * S,
        slideMax: 0.13 * S,
        plinthW: 0.144 * S,
        plinthH: 0.032 * S,
        plinthD: 0.244 * S
    });

    const matBrass = makeMat('mat_scope_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal', weathering: 'subtle'
    });
    const matDarkMetal = makeMat('mat_scope_dark_metal', 'secondary_trim', {
        color: pal.trim, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, microKind: 'knurled_grip'
    });
    const matLeather = makeMat('mat_scope_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matWood = makeMat('mat_scope_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matGlass = makeMat('mat_scope_lens_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
    });
    const matReticle = makeMat('mat_scope_reticle_core', 'emissive_core', {
        color: reticleHex, roughness: 0.14, metalness: 0.10,
        emissive: reticleHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: reticleHex, dayEmissiveIntensity: 0.22,
        nightEmissive: reticleHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matDialDecal = makeCanvasDecal('mat_scope_dial_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
        ctx.fillStyle = '#2B2F36';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.035;
        ctx.stroke();
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            const r0 = i % 3 === 0 ? r * 0.66 : r * 0.78;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a) * r * 0.92, cy + Math.sin(a) * r * 0.92);
            ctx.strokeStyle = i % 3 === 0 ? '#FFF6E5' : '#D4A24C';
            ctx.lineWidth = i % 3 === 0 ? w * 0.028 : w * 0.016;
            ctx.stroke();
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.17)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('4X', cx, cy, w * 0.48);
    }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.42 });

    const matPlaqueDecal = makeCanvasDecal('mat_scope_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B2C1B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = h * 0.08;
        ctx.strokeRect(w * 0.04, h * 0.08, w * 0.92, h * 0.84);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(h * 0.36)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MK IV OPTICS', w * 0.5, h * 0.52, w * 0.82);
    }, { width: 256, height: 128, roughness: 0.32, metalness: 0.48 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.aged_brass;
        const g = rHex(applied.accentColor, p.reticle);
        if (matByName.mat_scope_brass) matByName.mat_scope_brass.color.set(p.metal);
        if (matByName.mat_scope_dark_metal) matByName.mat_scope_dark_metal.color.set(p.trim);
        if (matByName.mat_scope_leather) matByName.mat_scope_leather.color.set(p.leather);
        if (matByName.mat_scope_wood) matByName.mat_scope_wood.color.set(p.wood);
        if (matByName.mat_scope_reticle_core) {
            matByName.mat_scope_reticle_core.color.set(g);
            setDayEmissive(matByName.mat_scope_reticle_core, g, 0.22);
            setNightEmissive(matByName.mat_scope_reticle_core, g, 1.35);
        }
    });

    // --- 1. Main Optical Barrel & Eyepiece Assembly ---
    const mainBarrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.145 * S], [L.rOcular * 0.96, -0.145 * S], [L.rMain * 0.94, -0.125 * S],
        [L.rMain, -0.115 * S], [L.rMain, 0.082 * S], [L.rMain * 0.92, 0.092 * S], [0, 0.092 * S]
    ], 20));
    const mainBarrelMesh = markNamedPart(makeMesh('scope_main_barrel', mainBarrelGeo, matBrass));
    mainBarrelMesh.rotation.x = Math.PI * 0.5;
    mainBarrelMesh.position.set(0, L.barrelY, 0);
    animGroup.add(mainBarrelMesh);
    mainBarrelGeo.dispose();

    const ocularGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.222 * S], [L.rOcular * 1.18, -0.222 * S], [L.rOcular * 1.20, -0.205 * S],
        [L.rOcular, -0.195 * S], [L.rOcular, -0.132 * S], [0, -0.132 * S]
    ], 18));
    const ocularMesh = markNamedPart(makeMesh('scope_rear_ocular_tube', ocularGeo, matBrass));
    ocularMesh.rotation.x = Math.PI * 0.5;
    ocularMesh.position.set(0, L.barrelY, 0);
    animGroup.add(ocularMesh);
    ocularGeo.dispose();

    const eyecupGeo = makeLatheProfile([
        [0, -0.232 * S], [L.rOcular * 1.12, -0.232 * S], [L.rOcular * 1.24, -0.220 * S],
        [L.rOcular * 1.24, -0.208 * S], [L.rOcular * 1.05, -0.208 * S], [0, -0.214 * S]
    ], 18);
    const eyecupMesh = makeMesh('scope_eyecup_cushion', eyecupGeo, matDarkMetal);
    eyecupMesh.rotation.x = Math.PI * 0.5;
    eyecupMesh.position.set(0, L.barrelY, 0);
    animGroup.add(eyecupMesh);
    eyecupGeo.dispose();

    const ocularCoreGeo = makeLatheProfile([
        [0, -0.226 * S], [L.rOcular * 0.86, -0.226 * S], [L.rOcular * 0.86, -0.218 * S], [0, -0.218 * S]
    ], 16);
    const ocularCoreMesh = makeMesh('scope_ocular_reticle_back', ocularCoreGeo, matReticle, false);
    ocularCoreMesh.rotation.x = Math.PI * 0.5;
    ocularCoreMesh.position.set(0, L.barrelY, 0);
    animGroup.add(ocularCoreMesh);
    ocularCoreGeo.dispose();

    const ocularGlassGeo = makeLatheProfile([
        [0, -0.236 * S], [L.rOcular * 0.90, -0.231 * S], [L.rOcular * 0.90, -0.227 * S], [0, -0.227 * S]
    ], 16);
    const ocularGlassMesh = makeMesh('scope_ocular_lens_glass', ocularGlassGeo, matGlass, false);
    ocularGlassMesh.rotation.x = Math.PI * 0.5;
    ocularGlassMesh.position.set(0, L.barrelY, 0);
    animGroup.add(ocularGlassMesh);
    ocularGlassGeo.dispose();

    const knurlRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.184 * S], [L.rOcular * 1.22, -0.184 * S], [L.rOcular * 1.26, -0.178 * S],
        [L.rOcular * 1.26, -0.156 * S], [L.rOcular * 1.22, -0.150 * S], [0, -0.150 * S]
    ], 16));
    const knurlMesh = makeMesh('scope_focus_knurl_ring', knurlRingGeo, matDarkMetal);
    knurlMesh.rotation.x = Math.PI * 0.5;
    knurlMesh.position.set(0, L.barrelY, 0);
    animGroup.add(knurlMesh);
    knurlRingGeo.dispose();

    for (const [tag, z0, z1, rOut] of [
        ['rear', -0.140 * S, -0.114 * S, L.rMain + 0.008 * S],
        ['front', 0.062 * S, 0.090 * S, L.rMain + 0.009 * S]
    ]) {
        const colGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, z0], [rOut * 0.96, z0], [rOut, z0 + 0.005 * S], [rOut, z1 - 0.005 * S], [rOut * 0.96, z1], [0, z1]
        ], 20));
        const colMesh = makeMesh(`scope_collar_${tag}`, colGeo, matBrass);
        colMesh.rotation.x = Math.PI * 0.5;
        colMesh.position.set(0, L.barrelY, 0);
        animGroup.add(colMesh);
        colGeo.dispose();
    }

    // --- 2. Vernier Elevation & Windage Turrets + Side Finder Sight (Asymmetric Focal) ---
    const turretSaddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rMain * 2.18, L.rMain * 2.18, 0.056 * S, 0.012 * S, 2, 2.3));
    const turretSaddle = markNamedPart(makeMesh('scope_turret_housing', turretSaddleGeo, matDarkMetal));
    turretSaddle.position.set(0, L.barrelY, -0.025 * S);
    animGroup.add(turretSaddle);
    turretSaddleGeo.dispose();

    const elevDialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rTurret * 1.06, 0], [L.rTurret * 1.06, 0.018 * S],
        [L.rTurret * 0.94, 0.022 * S], [L.rTurret * 0.94, 0.036 * S], [0, 0.036 * S]
    ], 16));
    const elevDial = markNamedPart(makeMesh('scope_elev_turret_dial', elevDialGeo, matBrass));
    elevDial.position.set(0, L.barrelY + L.rMain * 0.96, -0.025 * S);
    animGroup.add(elevDial);
    elevDialGeo.dispose();

    mountSurfaceDecal('decal_elev_dial', elevDial, matDialDecal, [L.rTurret * 1.62, L.rTurret * 1.62], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const windDialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rTurret * 0.96, 0], [L.rTurret * 0.96, 0.016 * S],
        [L.rTurret * 0.84, 0.020 * S], [L.rTurret * 0.84, 0.032 * S], [0, 0.032 * S]
    ], 16));
    const windDial = makeMesh('scope_windage_turret_dial', windDialGeo, matBrass);
    windDial.rotation.z = Math.PI * 0.5;
    windDial.position.set(-(L.rMain * 0.96), L.barrelY, -0.025 * S);
    animGroup.add(windDial);
    windDialGeo.dispose();

    const finderTubeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.065 * S], [0.014 * S, -0.065 * S], [0.012 * S, -0.055 * S],
        [0.012 * S, 0.048 * S], [0.016 * S, 0.062 * S], [0, 0.062 * S]
    ], 14));
    const finderTube = markNamedPart(makeMesh('scope_side_finder_tube', finderTubeGeo, matBrass));
    finderTube.rotation.x = Math.PI * 0.5;
    finderTube.position.set(L.rMain + 0.028 * S, L.barrelY + 0.018 * S, -0.018 * S);
    animGroup.add(finderTube);
    finderTubeGeo.dispose();

    for (const [fi, fz] of [[1, -0.048 * S], [2, 0.022 * S]]) {
        makeStrutBetween(
            `scope_finder_bracket_${fi}`,
            [L.rMain * 0.72, L.barrelY + 0.008 * S, fz],
            [L.rMain + 0.028 * S, L.barrelY + 0.018 * S, fz],
            0.0075 * S, matDarkMetal, { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
        );
    }

    for (const [tag, lz] of [['front', 0.045 * S], ['rear', -0.095 * S]]) {
        const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.026 * S, 0.034 * S, 0.005 * S, 2, 2.2));
        const lugMesh = makeMesh(`scope_rail_lug_${tag}`, lugGeo, matDarkMetal);
        lugMesh.position.set(0, L.barrelY - L.rMain - 0.004 * S, lz);
        animGroup.add(lugMesh);
        lugGeo.dispose();
    }

    // --- 3. Telescoping Draw-Tube & Objective Bell (Prismatic Slide) ---
    const drawtubePivot = mountPivotAtLocal('drawtube_pivot', animGroup, [0, L.barrelY, 0.06 * S], {
        role: 'telescoping_drawtube',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.slideMax] },
        defaultOpenRatio: extensionRatio
    });
    const drawtubeOffset = makeOffsetGroup(drawtubePivot, 'drawtube_offset', {
        rot: [0, 0, 0],
        pos: [0, 0, extensionRatio * L.slideMax]
    });

    const drawTubeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.145 * S], [L.rDraw, -0.145 * S], [L.rDraw, 0.055 * S], [0, 0.055 * S]
    ], 18));
    const drawTubeMesh = markNamedPart(makeMesh('scope_draw_tube', drawTubeGeo, matBrass));
    drawTubeMesh.rotation.x = Math.PI * 0.5;
    drawtubeOffset.add(drawTubeMesh);
    drawTubeGeo.dispose();

    const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.040 * S], [L.rDraw * 1.12, 0.040 * S], [L.rBell * 0.94, 0.072 * S],
        [L.rBell, 0.088 * S], [L.rBell, 0.148 * S], [L.rBell * 0.92, 0.156 * S], [0, 0.156 * S]
    ], 22));
    const bellMesh = markNamedPart(makeMesh('scope_objective_bell', bellGeo, matBrass));
    bellMesh.rotation.x = Math.PI * 0.5;
    drawtubeOffset.add(bellMesh);
    bellGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.132 * S], [L.rBell + 0.006 * S, 0.132 * S], [L.rBell + 0.007 * S, 0.154 * S],
        [L.rBell * 0.92, 0.160 * S], [0, 0.160 * S]
    ], 22));
    const bezelMesh = makeMesh('scope_objective_bezel', bezelGeo, matDarkMetal);
    bezelMesh.rotation.x = Math.PI * 0.5;
    drawtubeOffset.add(bezelMesh);
    bezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', drawtubeOffset, [0, 0, 0.132 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    });
    const objCoreGeo = makeLatheProfile([
        [0, -0.006 * S], [L.rBell * 0.80, -0.006 * S], [L.rBell * 0.80, 0.004 * S], [0, 0.008 * S]
    ], 18);
    const objCoreMesh = markNamedPart(makeMesh('scope_objective_reticle_core', objCoreGeo, matReticle, false));
    objCoreMesh.rotation.x = Math.PI * 0.5;
    corePivot.add(objCoreMesh);
    objCoreGeo.dispose();

    const objGlassGeo = makeLatheProfile([
        [0, 0.146 * S], [L.rBell * 0.86, 0.146 * S], [L.rBell * 0.86, 0.152 * S], [0, 0.164 * S]
    ], 20);
    const objGlassMesh = markNamedPart(makeMesh('scope_objective_lens_glass', objGlassGeo, matGlass, false));
    objGlassMesh.rotation.x = Math.PI * 0.5;
    drawtubeOffset.add(objGlassMesh);
    objGlassGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0052 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const riv = makeMesh(`scope_bell_rivet_${i + 1}`, rivetGeo, matBrass);
        riv.position.set(Math.cos(a) * (L.rBell + 0.005 * S), Math.sin(a) * (L.rBell + 0.005 * S), 0.142 * S);
        drawtubeOffset.add(riv);
    }
    rivetGeo.dispose();

    // --- 4. Optional Leather Barrel Wrap, Walnut Display Cradle & Flip-Up Lens Cap ---
    if (hasLeatherWrapAndCradle) {
        const sleeveGeo = makeLatheProfile([
            [0, -0.112 * S], [L.rMain + 0.0055 * S, -0.112 * S],
            [L.rMain + 0.0055 * S, 0.056 * S], [0, 0.056 * S]
        ], 20);
        const sleeveMesh = markNamedPart(makeMesh('scope_leather_wrap', sleeveGeo, matLeather));
        sleeveMesh.rotation.x = Math.PI * 0.5;
        sleeveMesh.position.set(0, L.barrelY, 0);
        animGroup.add(sleeveMesh);
        sleeveGeo.dispose();

        for (const [si, sz] of [[1, -0.078 * S], [2, 0.026 * S]]) {
            const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [0, sz - 0.007 * S], [L.rMain + 0.011 * S, sz - 0.007 * S],
                [L.rMain + 0.011 * S, sz + 0.007 * S], [0, sz + 0.007 * S]
            ], 20));
            const bandMesh = makeMesh(`scope_leather_cinch_${si}`, bandGeo, matBrass);
            bandMesh.rotation.x = Math.PI * 0.5;
            bandMesh.position.set(0, L.barrelY, 0);
            animGroup.add(bandMesh);
            bandGeo.dispose();
        }

        const lensCapPivot = mountPivotAtLocal('lens_cap_pivot', drawtubeOffset, [0, L.rBell + 0.008 * S, 0.156 * S], {
            role: 'lens_cap_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-125, 0] }
        });
        const lensCapOffset = makeOffsetGroup(lensCapPivot, 'lens_cap_offset', { rot: [-1.95, 0, 0], pos: [0, 0, 0] });

        const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.2));
        lensCapPivot.add(makeMesh('scope_lens_cap_knuckle', knuckleGeo, matDarkMetal));
        knuckleGeo.dispose();

        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rBell * 1.06, 0], [L.rBell * 1.06, 0.012 * S], [L.rBell * 0.88, 0.020 * S], [0, 0.022 * S]
        ], 18));
        const capMesh = markNamedPart(makeMesh('scope_lens_cap_lid', capGeo, matBrass));
        capMesh.rotation.x = Math.PI * 0.5;
        capMesh.position.set(0, -(L.rBell + 0.008 * S), 0.004 * S);
        lensCapOffset.add(capMesh);
        capGeo.dispose();

        const plinthTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.012 * S, 0.012 * S, L.plinthD + 0.012 * S, 0.004 * S, 2, 2.2));
        const plinthTrim = makeMesh('scope_cradle_brass_foot', plinthTrimGeo, matBrass);
        plinthTrim.position.set(0, 0.006 * S, -0.022 * S);
        animGroup.add(plinthTrim);
        plinthTrimGeo.dispose();

        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.008 * S, 2, 2.3));
        const plinthMesh = markNamedPart(makeMesh('scope_cradle_plinth', plinthGeo, matWood));
        plinthMesh.position.set(0, L.plinthH * 0.5 + 0.008 * S, -0.022 * S);
        animGroup.add(plinthMesh);
        plinthGeo.dispose();

        mountSurfaceDecal('decal_cradle_plaque', plinthMesh, matPlaqueDecal, [L.plinthW * 0.68, L.plinthH * 0.66], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0045
        });

        const yokeTopY = L.barrelY - L.rMain * 0.15;
        const yokeBaseY = L.plinthH + 0.002 * S;
        const yokePts = [
            [-0.044 * S, yokeBaseY],
            [0.044 * S, yokeBaseY],
            [0.056 * S, yokeTopY],
            [0.040 * S, yokeTopY],
            [0.026 * S, L.barrelY - L.rMain * 0.85],
            [-0.026 * S, L.barrelY - L.rMain * 0.85],
            [-0.040 * S, yokeTopY],
            [-0.056 * S, yokeTopY]
        ];
        const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokePts, 0.018 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }));
        for (const [tag, yz] of [['front', 0.045 * S], ['rear', -0.095 * S]]) {
            const yokeMesh = markNamedPart(makeMesh(`scope_cradle_yoke_${tag}`, yokeGeo, matBrass));
            yokeMesh.position.set(0, 0, yz);
            animGroup.add(yokeMesh);
        }
        yokeGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.barrelY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('optic_muzzle', drawtubeOffset, [0, 0, 0.160 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_scope_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}