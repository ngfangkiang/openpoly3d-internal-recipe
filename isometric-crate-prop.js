// Asset: isometric_crate_prop | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// High-fidelity Stylized Dungeon/Logistics Crate with openable lid, brass rivets, and custom decals.

export const meta = {
    id: 'isometric_crate_prop',
    name: 'Isometric Interactive Crate',
    pack: 'dungeon_pack',
    archetype: 'interactive_prop',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['openable_container', 'destructible_debris', 'surface_placement'],
    sceneTags: ['crate', 'container', 'loot', 'wood', 'dungeon', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'dark_mahogany', 'weathered_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        heightOrWidth: { type: 'number', group: 'proportion', default: 0.90, min: 0.75, max: 1.10, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Artisan Oak Crate', values: { colorway: 'warm_oak', accentColor: '', heightOrWidth: 0.90, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Supply Coffer', values: { colorway: 'weathered_iron', accentColor: '', heightOrWidth: 0.75, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Royal Cargo', values: { colorway: 'dark_mahogany', accentColor: '', heightOrWidth: 1.10, openAmount: 0.0, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Eldritch Runed Chest', values: { colorway: 'dark_mahogany', accentColor: '#00E5FF', heightOrWidth: 0.95, openAmount: 0.5, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ironbound Heavy Chest', values: { colorway: 'weathered_iron', accentColor: '#FF9E2C', heightOrWidth: 1.00, openAmount: 0.2, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_artisan_desk', 'golden_ui_trophy', 'golden_medieval_tavern', 'golden_elixir_flask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak', 'dark_mahogany', 'weathered_iron'], 'warm_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const heightOrWidth = clamp(options.heightOrWidth, 0.75, 1.10, 0.90);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, heightOrWidth, openAmount, nightMode, scale: S });

    const PALETTES = {
        warm_oak: { wood: '#9C6B3F', trim: '#5A3A22', metal: '#D4A24C', glow: '#FF9E2C' },
        dark_mahogany: { wood: '#6E4726', trim: '#3D2412', metal: '#B8C4D0', glow: '#00E5FF' },
        weathered_iron: { wood: '#525964', trim: '#3A414A', metal: '#3A414A', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    // Box outer size calculations
    const L = strictLayout({
        S,
        baseW: heightOrWidth * S,
        baseH: heightOrWidth * 0.76 * S,
        baseD: heightOrWidth * S,
        lidH: heightOrWidth * 0.18 * S,
        wallThick: 0.045 * S,
        hingeOffsetZ: -0.012 * S
    });

    // Material specifications following the PBR ladder
    const matWood = makeMat('mat_crate_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.03 });
    const matTrim = makeMat('mat_crate_trim', 'primary_surface', { color: pal.trim, roughness: 0.82, metalness: 0.02 });
    const matMetal = makeMat('mat_crate_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.90 });
    const matGlow = makeMat('mat_crate_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 2.0 : 0.2,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.2, nightEmissive: glowHex, nightEmissiveIntensity: 2.0, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crate_wood) matByName.mat_crate_wood.color.set(p.wood);
        if (matByName.mat_crate_trim) matByName.mat_crate_trim.color.set(p.trim);
        if (matByName.mat_crate_metal) matByName.mat_crate_metal.color.set(p.metal);
        if (matByName.mat_crate_glow) {
            matByName.mat_crate_glow.color.set(g);
            setDayEmissive(matByName.mat_crate_glow, g, 0.2);
            setNightEmissive(matByName.mat_crate_glow, g, 2.0);
        }
    });

    // Base Group
    const baseGroup = makeGroup('crate_base_group');
    animGroup.add(baseGroup);

    // Main Box Base Cavity (Recessed Panel with UpAxis +Y for hollow interiors)
    const baseBox = markNamedPart(makeMesh('crate_base_box', makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.baseH * 0.82, 0.008 * S, { upAxis: '+y' }), matWood));
    baseBox.position.set(0, L.baseH * 0.5, 0);
    baseGroup.add(baseBox);

    // Corner Plinths & Iron Corner Brackets on the Base
    const bracketW = 0.06 * S;
    const bracketGeo = makeRoundedBox(bracketW, L.baseH * 1.01, bracketW, 0.004 * S, 2, 2.5);
    const rivetGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bx = sx * (L.baseW * 0.5 - bracketW * 0.45);
            const bz = sz * (L.baseD * 0.5 - bracketW * 0.45);
            
            const bracket = makeMesh(`base_bracket_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matTrim);
            bracket.position.set(bx, L.baseH * 0.5, bz);
            baseGroup.add(bracket);

            // Dominating stylized hardware rivets (1.5x chunky scale)
            const rivetTop = makeMesh(`rivet_top_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
            rivetTop.position.set(sx * (L.baseW * 0.505), L.baseH * 0.82, sz * (L.baseD * 0.505));
            const rivetBot = makeMesh(`rivet_bot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
            rivetBot.position.set(sx * (L.baseW * 0.505), L.baseH * 0.18, sz * (L.baseD * 0.505));
            baseGroup.add(rivetTop, rivetBot);
        }
    }
    bracketGeo.dispose();

    // Side structural horizontal wooden boards to reinforce the vinyl look
    const plankH = 0.11 * S;
    const sidePlankGeo = makeRoundedBox(L.baseW * 0.84, plankH, 0.02 * S, 0.006 * S, 2, 2.5);
    
    // Front Board
    const plankFront = makeMesh('plank_front_mid', sidePlankGeo, matWood);
    plankFront.position.set(0, L.baseH * 0.5, L.baseD * 0.5 + 0.008 * S);
    baseGroup.add(plankFront);

    // Back Board
    const plankBack = makeMesh('plank_back_mid', sidePlankGeo, matWood);
    plankBack.position.set(0, L.baseH * 0.5, -L.baseD * 0.5 - 0.008 * S);
    baseGroup.add(plankBack);

    // Left and Right Boards
    const sidePlankGeoRot = makeRoundedBox(0.02 * S, plankH, L.baseD * 0.84, 0.006 * S, 2, 2.5);
    const plankLeft = makeMesh('plank_left_mid', sidePlankGeoRot, matWood);
    plankLeft.position.set(-L.baseW * 0.5 - 0.008 * S, L.baseH * 0.5, 0);
    const plankRight = makeMesh('plank_right_mid', sidePlankGeoRot, matWood);
    plankRight.position.set(L.baseW * 0.5 + 0.008 * S, L.baseH * 0.5, 0);
    baseGroup.add(plankLeft, plankRight);

    sidePlankGeo.dispose();
    sidePlankGeoRot.dispose();

    // Decals for visual interest (Front Stencil)
    const matDecal = makeCanvasDecal('mat_crate_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C1613';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = glowHex;
        // Drawing an isometric gear/dungeon motif icon
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, h * 0.3, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#1C1613';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, h * 0.16, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, transparent: true, alphaTest: 0.15 });

    mountSurfaceDecal('crate_logo_front', plankFront, matDecal, [0.18 * S, 0.18 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: baseGroup });

    // Hinge Joint & Lid Assembly
    // Lid opening rotation around -X at the upper rear rim
    const lidPivotY = L.baseH;
    const lidPivotZ = -L.baseD * 0.5 - L.hingeOffsetZ;

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, lidPivotY, lidPivotZ], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-110, 0] }, defaultOpenRatio: openAmount
    }));

    // Lid Offset Group to host lid geometry cleanly (prevents direct node rotation issues)
    const lidOff = makeOffsetGroup(lidPivot, 'lid_offset', { rot: [-openAmount * (110 * Math.PI / 180), 0, 0], pos: [0, 0, 0] });

    // Vaulted/Hollow Lid Box to prevent interior clipping with nested sockets/gems
    const lidBoxGeo = makeRoundedBox(L.baseW, L.lidH, L.baseD, 0.02 * S, 3, 2.6);
    const lidBox = markNamedPart(makeMesh('crate_lid_box', lidBoxGeo, matWood));
    // Position offset from pivot origin
    lidBox.position.set(0, L.lidH * 0.5, L.baseD * 0.5 + L.hingeOffsetZ);
    lidOff.add(lidBox);

    // Lid Strap trims and center handle
    const trimW = 0.04 * S;
    const lidStrapGeo = makeRoundedBox(L.baseW * 1.01, 0.02 * S, trimW, 0.004 * S, 2, 2.5);
    for (const sz of [-1, 1]) {
        const strap = makeMesh(`lid_trim_strap_${sz > 0 ? 'f' : 'b'}`, lidStrapGeo, matTrim);
        strap.position.set(0, L.lidH, sz * (L.baseD * 0.42) + L.hingeOffsetZ + L.baseD * 0.5);
        lidOff.add(strap);
    }
    lidStrapGeo.dispose();

    // Stylized Handle affordance
    const handleBase = makeMesh('crate_lid_handle_base', makeRoundedBox(0.18 * S, 0.024 * S, 0.06 * S, 0.008 * S, 2, 2.5), matMetal);
    handleBase.position.set(0, L.lidH + 0.012 * S, L.baseD * 0.5 + L.hingeOffsetZ);
    lidOff.add(handleBase);

    const handleGlow = makeMesh('crate_lid_handle_gem', bakeConvexEdgeHighlight(makeRoundedBox(0.04 * S, 0.04 * S, 0.04 * S, 0.008 * S, 2, 2.5)), matGlow);
    handleGlow.position.set(0, L.lidH + 0.04 * S, L.baseD * 0.5 + L.hingeOffsetZ);
    lidOff.add(handleGlow);

    // Sockets & Colliders
    addSocket('top_stack', lidOff, [0, L.lidH + 0.02 * S, L.baseD * 0.5 + L.hingeOffsetZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', baseGroup, [0, L.baseH * 0.35, 0], [0, 0, 0], { accepts: ['pickup', 'currency_pouch', 'gem_ore'] });
    addAutoCollider(animGroup, { name: 'col_crate_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    rivetGeo.dispose();

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}