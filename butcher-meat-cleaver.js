// Asset: butcher_meat_cleaver | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi forged butcher meat cleaver with full-tang walnut handle, punched hanging hole, honed edge bevel, optional bone-breaker spine hook, and skinned leather lanyard.
export const meta = {
    id: 'butcher_meat_cleaver',
    name: 'Butcher Meat Cleaver',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'chopping_tool', 'energy_core'],
    sceneTags: ['weapon', 'cleaver', 'butcher', 'melee', 'kitchen', 'dwarf', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'forged_iron', options: ['forged_iron', 'gilded_chef', 'ember_butcher'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.56, step: 0.02 },
        bladeWidth: { type: 'number', group: 'proportion', default: 0.22, min: 0.17, max: 0.28, step: 0.01 },
        cleaverAttachment: { type: 'select', group: 'structure', default: 'hook_and_lanyard', options: ['clean', 'lanyard', 'hook_and_lanyard'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Master Butcher Cleaver', values: { finish: 'forged_iron', accentColor: '', bladeLength: 0.44, bladeWidth: 0.22, cleaverAttachment: 'hook_and_lanyard', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Kitchen Prep Cleaver', values: { finish: 'gilded_chef', accentColor: '', bladeLength: 0.34, bladeWidth: 0.17, cleaverAttachment: 'clean', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Colossal Bone Splitter', values: { finish: 'forged_iron', accentColor: '', bladeLength: 0.56, bladeWidth: 0.28, cleaverAttachment: 'hook_and_lanyard', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Forge Ember Cleaver', values: { finish: 'ember_butcher', accentColor: '#FF6B00', bladeLength: 0.48, bladeWidth: 0.24, cleaverAttachment: 'hook_and_lanyard', nightMode: true, scale: 1.02 } },
        alt_silhouette: { label: 'Tavern Chopping Knife', values: { finish: 'gilded_chef', accentColor: '#D4A24C', bladeLength: 0.40, bladeWidth: 0.25, cleaverAttachment: 'lanyard', nightMode: false, scale: 0.96 } }
    },
    relatedAssets: ['butcher_chopping_block', 'iron_meat_hook_rack', 'forge_blacksmith_hammer', 'chef_vinyl_character'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeRecessedPanel, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['forged_iron', 'gilded_chef', 'ember_butcher'], 'forged_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.34, 0.56, 0.44);
    const bladeWidth = clamp(options.bladeWidth, 0.17, 0.28, 0.22);
    const cleaverAttachment = pick(options.cleaverAttachment, ['clean', 'lanyard', 'hook_and_lanyard'], 'hook_and_lanyard');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, bladeLength, bladeWidth, cleaverAttachment, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags,
        rarity: finish === 'ember_butcher' ? 'epic' : (finish === 'gilded_chef' ? 'rare' : 'uncommon')
    });

    const PALETTES = {
        forged_iron: { blade: '#A8B3BE', edge: '#DCE5EE', spine: '#383F48', brass: '#D4A24C', wood: '#8B5A32', leather: '#523420', glow: '#FF9E2C' },
        gilded_chef: { blade: '#C6D1DC', edge: '#EEF5FB', spine: '#4B5360', brass: '#E0B254', wood: '#9C6B3F', leather: '#6E4726', glow: '#F2C14E' },
        ember_butcher: { blade: '#7C8592', edge: '#C4CFD9', spine: '#2A2E36', brass: '#B8763C', wood: '#5A3822', leather: '#3A2318', glow: '#FF6B00' }
    };
    const pal = PALETTES[finish] || PALETTES.forged_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasHook = cleaverAttachment === 'hook_and_lanyard';
    const hasLanyard = cleaverAttachment === 'lanyard' || cleaverAttachment === 'hook_and_lanyard';

    const L = strictLayout({
        S,
        handleLen: 0.24 * S,
        handleThickX: 0.044 * S,
        handleDepthZ: 0.056 * S,
        tangThickX: 0.018 * S,
        tangDepthZ: 0.044 * S,
        bolsterY: 0.132 * S,
        bolsterH: 0.058 * S,
        bolsterThickX: 0.062 * S,
        bladeBaseY: 0.156 * S,
        bladeLen: bladeLength * S,
        bladeW: bladeWidth * S,
        bladeThickX: 0.032 * S,
        spineZ: -0.050 * S,
        edgeZ: -0.050 * S + bladeWidth * S,
        rHole: 0.017 * S,
        rRivet: 0.0085 * S,
        rPommelRing: 0.020 * S,
        pommelY: -0.134 * S
    });

    const matBlade = makeMat('mat_cleaver_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset
    });
    const matEdge = makeMat('mat_cleaver_edge', 'metal_hardware', {
        color: pal.edge, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.95
    });
    const matSpine = makeMat('mat_cleaver_spine', 'metal_hardware', {
        color: pal.spine, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_cleaver_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matWood = makeMat('mat_cleaver_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matLeather = makeMat('mat_cleaver_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matEmber = makeMat('mat_cleaver_ember', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.forged_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cleaver_blade) matByName.mat_cleaver_blade.color.set(p.blade);
        if (matByName.mat_cleaver_edge) matByName.mat_cleaver_edge.color.set(p.edge);
        if (matByName.mat_cleaver_spine) matByName.mat_cleaver_spine.color.set(p.spine);
        if (matByName.mat_cleaver_brass) matByName.mat_cleaver_brass.color.set(p.brass);
        if (matByName.mat_cleaver_wood) matByName.mat_cleaver_wood.color.set(p.wood);
        if (matByName.mat_cleaver_leather) matByName.mat_cleaver_leather.color.set(p.leather);
        if (matByName.mat_cleaver_ember) {
            matByName.mat_cleaver_ember.color.set(g);
            setDayEmissive(matByName.mat_cleaver_ember, g, 0.22);
            setNightEmissive(matByName.mat_cleaver_ember, g, 1.45);
        }
    });

    // Layer 1: Full-Tang Steel Core & Ergonomic Sculpted Wood Scales (Grip centered at [0, 0, 0])
    const tangGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tangThickX, L.handleLen + 0.04 * S, L.tangDepthZ + 0.008 * S, 0.006 * S, 2, 2.4));
    const tangMesh = markNamedPart(makeMesh('cleaver_tang_core', tangGeo, matSpine));
    tangMesh.position.set(0, 0.006 * S, 0);
    animGroup.add(tangMesh);
    tangGeo.dispose();

    const scaleThick = (L.handleThickX - L.tangThickX) * 0.5 + 0.008 * S;
    const scaleGeo = makeRoundedBox(scaleThick, L.handleLen, L.handleDepthZ, 0.011 * S, 2, 2.45, 0.92);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const scaleMesh = markNamedPart(makeMesh(`handle_scale_${tag}`, scaleGeo, matWood));
        scaleMesh.position.set(sx * (L.tangThickX * 0.5 + scaleThick * 0.5 - 0.005 * S), 0, 0);
        animGroup.add(scaleMesh);
    }
    scaleGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 10, 8);
    const rivetYs = [-0.078 * S, 0.0 * S, 0.076 * S];
    for (const [idx, ry] of rivetYs.entries()) {
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`handle_rivet_${sx > 0 ? 'l' : 'r'}_${idx}`, rivetGeo, matBrass);
            riv.scale.set(0.65, 1.0, 1.0);
            riv.position.set(sx * (L.handleThickX * 0.5 + 0.002 * S), ry, 0);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // Spiral Leather Grip Wrap near lower handle
    const wrapGeo = wrapRibbonOnSurface(
        () => L.handleDepthZ * 0.52,
        -0.098 * S,
        -0.022 * S,
        { turns: 2.5, samples: 40, thickness: 0.006 * S, width: 0.018 * S, embed: 0.002 * S, profile: 'strap' }
    );
    const wrapMesh = markNamedPart(makeMesh('handle_leather_wrap', wrapGeo, matLeather));
    wrapMesh.scale.set(L.handleThickX / L.handleDepthZ, 1, 1);
    animGroup.add(wrapMesh);
    wrapGeo.dispose();

    // Chunky Forged Pommel Butt-Cap
    const pommelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleThickX * 1.18, 0.044 * S, L.handleDepthZ * 1.24, 0.012 * S, 2, 2.5));
    const pommelMesh = markNamedPart(makeMesh('cleaver_pommel_cap', pommelGeo, matSpine));
    pommelMesh.position.set(0, L.pommelY, -0.002 * S);
    animGroup.add(pommelMesh);
    pommelGeo.dispose();

    const pommelTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleThickX * 1.24, 0.014 * S, L.handleDepthZ * 1.28, 0.005 * S, 2, 2.5));
    const pommelTrim = makeMesh('cleaver_pommel_trim', pommelTrimGeo, matBrass);
    pommelTrim.position.set(0, L.pommelY + 0.016 * S, -0.002 * S);
    animGroup.add(pommelTrim);
    pommelTrimGeo.dispose();

    // Layer 2: Oversized Sculpted Bolster & Knuckle Guard Collar
    const bolsterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.048 * S, -0.026 * S],
        [0.044 * S, -0.024 * S],
        [0.072 * S, 0.006 * S],
        [0.064 * S, 0.032 * S],
        [-0.056 * S, 0.032 * S],
        [-0.058 * S, 0.002 * S]
    ], L.bolsterThickX, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const bolsterMesh = markNamedPart(makeMesh('cleaver_bolster', bolsterGeo, matSpine));
    bolsterMesh.position.set(0, L.bolsterY, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bolsterThickX * 1.08, 0.018 * S, 0.098 * S, 0.006 * S, 2, 2.5));
    const collarMesh = makeMesh('bolster_brass_collar', collarGeo, matBrass);
    collarMesh.position.set(0, L.bolsterY - 0.018 * S, 0.002 * S);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 8, 16);
    for (const sx of [-1, 1]) {
        const bezel = makeMesh(`bolster_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matBrass);
        bezel.rotation.y = Math.PI * 0.5;
        bezel.position.set(sx * (L.bolsterThickX * 0.5 + 0.002 * S), L.bolsterY + 0.004 * S, 0.004 * S);
        animGroup.add(bezel);
    }
    bezelGeo.dispose();

    // Energy / Forge-Ember Core Medallion in Standard core_pivot
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bolsterY + 0.004 * S, 0.004 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
    const gemMesh = makeMesh('cleaver_core_ember', gemGeo, matEmber, false);
    gemMesh.scale.set(1.95, 0.88, 0.88);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    // Layer 3: Broad Forged Cleaver Blade with True Punched Hanging Hole
    const holeU = L.edgeZ - 0.048 * S;
    const holeV = L.bladeLen - 0.052 * S;
    const holeSegs = 14;
    const holeLoop = [];
    for (let i = 0; i < holeSegs; i++) {
        const a = -(i / holeSegs) * Math.PI * 2;
        holeLoop.push([holeU + Math.cos(a) * L.rHole, holeV + Math.sin(a) * L.rHole]);
    }

    const bladeProfile = [
        [L.spineZ + 0.006 * S, -0.010 * S],
        [L.spineZ + L.bladeW * 0.34, -0.010 * S],
        [L.edgeZ - 0.016 * S, 0.016 * S],
        [L.edgeZ, L.bladeLen * 0.36],
        [L.edgeZ - 0.005 * S, L.bladeLen * 0.80],
        [L.edgeZ - 0.030 * S, L.bladeLen],
        [L.spineZ + 0.006 * S, L.bladeLen - 0.014 * S],
        [L.spineZ, L.bladeLen * 0.48]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladeProfile, L.bladeThickX, 0.007 * S, {
        axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2, holes: [holeLoop]
    }), 0.16);
    const bladeMesh = markNamedPart(makeMesh('cleaver_blade_body', bladeGeo, matBlade));
    bladeMesh.position.set(0, L.bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    // Bright Honed Cutting Edge Bevel (stepped narrower in X, proud in +Z -> zero Z-fighting)
    const edgeProfile = [
        [L.edgeZ - 0.026 * S, 0.018 * S],
        [L.edgeZ + 0.004 * S, 0.022 * S],
        [L.edgeZ + 0.017 * S, L.bladeLen * 0.36],
        [L.edgeZ + 0.012 * S, L.bladeLen * 0.80],
        [L.edgeZ - 0.016 * S, L.bladeLen + 0.004 * S],
        [L.edgeZ - 0.036 * S, L.bladeLen - 0.010 * S],
        [L.edgeZ - 0.020 * S, L.bladeLen * 0.50]
    ];
    const edgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(edgeProfile, L.bladeThickX * 0.46, 0.005 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.20);
    const edgeMesh = markNamedPart(makeMesh('cleaver_cutting_edge', edgeGeo, matEdge));
    edgeMesh.position.set(0, L.bladeBaseY, 0);
    animGroup.add(edgeMesh);
    edgeGeo.dispose();

    // Heavy Forged Spine Reinforcement Bar along -Z (stepped wider in X than blade)
    const spineBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX + 0.014 * S, L.bladeLen - 0.018 * S, 0.032 * S, 0.008 * S, 2, 2.5));
    const spineBar = markNamedPart(makeMesh('cleaver_spine_bar', spineBarGeo, matSpine));
    spineBar.position.set(0, L.bladeBaseY + L.bladeLen * 0.48, L.spineZ + 0.008 * S);
    animGroup.add(spineBar);
    spineBarGeo.dispose();

    // Hanging-Hole Brass Grommet Ring
    const grommetGeo = new THREE.TorusGeometry(L.rHole + 0.002 * S, 0.006 * S, 8, 18);
    const grommetMesh = markNamedPart(makeMesh('blade_hole_grommet', grommetGeo, matBrass));
    grommetMesh.rotation.y = Math.PI * 0.5;
    grommetMesh.position.set(0, L.bladeBaseY + holeV, holeU);
    animGroup.add(grommetMesh);
    grommetGeo.dispose();

    // Layer 4: Bilateral Forged Recessed Fullers & Spine Rivet Studs (4-View Detail)
    const fullerDepthX = 0.014 * S;
    const fullerH = L.bladeLen * 0.42;
    const fullerW = L.bladeW * 0.26;
    const fullerCenterY = L.bladeBaseY + L.bladeLen * 0.62;
    const fullerCenterZ = L.spineZ + L.bladeW * 0.34;
    for (const sx of [-1, 1]) {
        const faceDir = sx > 0 ? '+x' : '-x';
        const fullerGeo = makeRecessedPanel(fullerDepthX, fullerH, fullerW, 0.010 * S, 0.005 * S, 0.003 * S, { upAxis: faceDir });
        const fuller = makeMesh(`blade_fuller_${sx > 0 ? 'l' : 'r'}`, fullerGeo, matSpine);
        fuller.position.set(sx * (L.bladeThickX * 0.5 + 0.003 * S), fullerCenterY, fullerCenterZ);
        animGroup.add(fuller);
        fullerGeo.dispose();
    }

    const studGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (const [idx, frac] of [0.20, 0.50, 0.80].entries()) {
        for (const sx of [-1, 1]) {
            const stud = makeMesh(`spine_stud_${sx > 0 ? 'l' : 'r'}_${idx}`, studGeo, matBrass);
            stud.scale.set(0.65, 1.0, 1.0);
            stud.position.set(sx * ((L.bladeThickX + 0.014 * S) * 0.5 + 0.001 * S), L.bladeBaseY + L.bladeLen * frac, L.spineZ + 0.008 * S);
            animGroup.add(stud);
        }
    }
    studGeo.dispose();

    // Layer 5: 512px Forged Butcher's Guild Seal Decal on Both Unobstructed Blade Cheeks
    const sealMat = makeCanvasDecal('mat_butcher_seal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.spine;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(cx - 56, cy - 56);
        ctx2d.lineTo(cx + 56, cy + 56);
        ctx2d.moveTo(cx + 56, cy - 56);
        ctx2d.lineTo(cx - 56, cy + 56);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('NO.1', cx, cy + 78, w * 0.55);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.36 });

    const decalSize = 0.072 * S;
    mountSurfaceDecal('blade_seal_l', bladeMesh, sealMat, [decalSize, decalSize], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, offsetUV: [0, -0.095 * S], parent: animGroup
    });
    mountSurfaceDecal('blade_seal_r', bladeMesh, sealMat, [decalSize, decalSize], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, offsetUV: [0, -0.095 * S], parent: animGroup
    });

    // Optional Structure 1: Forged Bone-Breaker Spine Hook at Upper -Z Spine
    if (hasHook) {
        const hookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.016 * S, -0.028 * S],
            [0.016 * S, 0.036 * S],
            [-0.022 * S, 0.044 * S],
            [-0.068 * S, 0.022 * S],
            [-0.052 * S, -0.008 * S],
            [-0.028 * S, 0.012 * S],
            [-0.010 * S, -0.024 * S]
        ], L.bladeThickX * 0.78, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.16);
        const hookMesh = markNamedPart(makeMesh('cleaver_spine_hook', hookGeo, matSpine));
        hookMesh.position.set(0, L.bladeBaseY + L.bladeLen - 0.062 * S, L.spineZ);
        animGroup.add(hookMesh);
        hookGeo.dispose();

        const hookCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX + 0.018 * S, 0.056 * S, 0.030 * S, 0.006 * S, 2, 2.5));
        const hookCollar = makeMesh('spine_hook_collar', hookCollarGeo, matBrass);
        hookCollar.position.set(0, L.bladeBaseY + L.bladeLen - 0.062 * S, L.spineZ + 0.008 * S);
        animGroup.add(hookCollar);
        hookCollarGeo.dispose();
    }

    // Optional Structure 2: Pommel Iron Ring & Skinned Leather Wrist Lanyard
    if (hasLanyard) {
        const ringGeo = new THREE.TorusGeometry(L.rPommelRing, 0.006 * S, 8, 16);
        const pommelRing = markNamedPart(makeMesh('cleaver_pommel_ring', ringGeo, matBrass));
        pommelRing.position.set(0, L.pommelY - 0.026 * S, -0.002 * S);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.pommelY - 0.034 * S, -0.002 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));

        const beadGeo = makeLatheProfile([
            [0, -0.012 * S], [0.011 * S, -0.010 * S], [0.014 * S, 0], [0.011 * S, 0.010 * S], [0, 0.012 * S]
        ], 12);
        const beadMesh = makeMesh('lanyard_keeper_bead', beadGeo, matBrass);
        beadMesh.position.set(0, -0.014 * S, 0);
        tasselPivot.add(beadMesh);
        beadGeo.dispose();

        const lanyard = makeSkinnedTube('cleaver_lanyard', [
            [0, 0, 0],
            [0.008 * S, -0.068 * S, -0.010 * S],
            [0.014 * S, -0.138 * S, -0.016 * S]
        ], [0.012 * S, 0.018 * S, 0.009 * S], matLeather, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'strap', aspect: 0.35
        });
        for (const b of lanyard.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // Standard Sockets & Analytical Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.bladeBaseY + L.bladeLen, L.edgeZ * 0.55], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_cleaver_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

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