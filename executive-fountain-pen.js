// Asset: executive_fountain_pen | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'executive_fountain_pen',
    name: 'Executive Fountain Pen',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'product_display', 'desk_stationery'],
    sceneTags: ['pen', 'fountain_pen', 'stationery', 'luxury', 'ecommerce', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_gold', options: ['obsidian_gold', 'burgundy_brass', 'cobalt_chrome'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        capMode: { type: 'select', group: 'structure', default: 'posted', options: ['posted', 'uncapped_side', 'closed'] },
        hasInkwell: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian & Gold Atelier Set',
            values: { colorway: 'obsidian_gold', accentColor: '', barrelLength: 1.0, capMode: 'posted', hasInkwell: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Closed Travel Pen',
            values: { colorway: 'cobalt_chrome', accentColor: '', barrelLength: 0.85, capMode: 'closed', hasInkwell: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Burgundy Desk Suite',
            values: { colorway: 'burgundy_brass', accentColor: '', barrelLength: 1.15, capMode: 'uncapped_side', hasInkwell: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Gallery Showcase',
            values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', barrelLength: 1.05, capMode: 'posted', hasInkwell: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Minimalist Open Nib Display',
            values: { colorway: 'burgundy_brass', accentColor: '#FF9E2C', barrelLength: 1.0, capMode: 'uncapped_side', hasInkwell: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['leather_desk_blotter', 'crystal_inkwell_set', 'mechanical_desk_clock', 'brass_letter_opener'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup, makeOffsetGroup,
        mountPivotAtLocal, mountOnBounds, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeLoftSurface, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_gold', 'burgundy_brass', 'cobalt_chrome'], 'obsidian_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.85, 1.18, 1.0);
    const capMode = pick(options.capMode, ['posted', 'uncapped_side', 'closed'], 'posted');
    const hasInkwell = options.hasInkwell !== undefined ? Boolean(options.hasInkwell) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, capMode, hasInkwell, nightMode, scale: S });

    const PALETTES = {
        obsidian_gold: {
            barrel: '#1E222A', metal: '#D4A24C', inlay: '#DCE4EC',
            plinth: '#3C2A1E', velvet: '#242933', grip: '#2C313A', glow: '#FF9E2C', ink: '#1E5CE6'
        },
        burgundy_brass: {
            barrel: '#6E1D2A', metal: '#C9963E', inlay: '#F2E8DC',
            plinth: '#4B3222', velvet: '#2E1E24', grip: '#3A2328', glow: '#FFB84D', ink: '#8E1E3A'
        },
        cobalt_chrome: {
            barrel: '#1D438A', metal: '#B8C4D0', inlay: '#E8F2FC',
            plinth: '#262C36', velvet: '#1D2530', grip: '#253244', glow: '#00E5FF', ink: '#0095CC'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        BL: barrelLength,
        plinthW: (1.06 + (barrelLength - 1.0) * 0.55) * S,
        plinthLowerH: 0.115 * S,
        plinthD: 0.52 * S,
        trayH: 0.036 * S,
        rBarrel: 0.056 * S,
        rCap: 0.062 * S,
        rGrip: 0.043 * S,
        penTiltRad: 0.145,
        penCenterY: 0.295 * S,
        penZ: 0.055 * S,
        cradleSpanX: 0.21 * barrelLength * S,
        rInkwell: 0.105 * S,
        inkwellH: 0.185 * S,
        rCrest: 0.058 * S,
        labelY: 0.56 * S
    });

    const matBarrel = makeMat('mat_pen_barrel', 'primary_surface', {
        color: pal.barrel, roughness: 0.18, metalness: 0.08,
        clearcoat: 0.85, clearcoatRoughness: 0.12, hdrClearcoat: 0.92
    });
    const matMetal = makeMat('mat_pen_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matInlay = makeMat('mat_pen_inlay', 'metal_hardware', {
        color: pal.inlay, roughness: 0.20, metalness: 0.54, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_pen_plinth', 'wood_natural', {
        color: pal.plinth, roughness: 0.78, metalness: 0.03, microKind: 'wood'
    });
    const matVelvet = makeMat('mat_pen_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGrip = makeMat('mat_pen_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.56, metalness: 0.08, microKind: 'knurled_grip'
    });
    const matEbonite = makeMat('mat_pen_ebonite', 'secondary_trim', {
        color: '#1A1D22', roughness: 0.82, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_pen_glass', 'glass_clear', {
        color: '#DCEFF8', roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.38, depthWrite: false
    });
    const matGlow = makeMat('mat_pen_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matInkCore = makeMat('mat_pen_ink_core', 'emissive_core', {
        color: pal.ink, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.15,
        dayEmissive: pal.ink, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pen_barrel) matByName.mat_pen_barrel.color.set(p.barrel);
        if (matByName.mat_pen_metal) matByName.mat_pen_metal.color.set(p.metal);
        if (matByName.mat_pen_inlay) matByName.mat_pen_inlay.color.set(p.inlay);
        if (matByName.mat_pen_plinth) matByName.mat_pen_plinth.color.set(p.plinth);
        if (matByName.mat_pen_velvet) matByName.mat_pen_velvet.color.set(p.velvet);
        if (matByName.mat_pen_grip) matByName.mat_pen_grip.color.set(p.grip);
        if (matByName.mat_pen_glow) {
            matByName.mat_pen_glow.color.set(g);
            setDayEmissive(matByName.mat_pen_glow, g, 0.22);
            setNightEmissive(matByName.mat_pen_glow, g, 1.45);
        }
        if (matByName.mat_pen_ink_core) {
            matByName.mat_pen_ink_core.color.set(p.ink);
            setDayEmissive(matByName.mat_pen_ink_core, p.ink, 0.15);
            setNightEmissive(matByName.mat_pen_ink_core, g, 1.15);
        }
    });

    // 1. Stepped Display Plinth, Velvet Tray, Feet & Front/Rear Detail
    const plinthLower = markNamedPart(makeMesh(
        'pen_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthLowerH, L.plinthD, 0.028 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinthLower.position.set(0, L.plinthLowerH * 0.5 + 0.018 * S, 0);
    animGroup.add(plinthLower);

    const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.095 * S, 0.009 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`pen_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.41), 0.013 * S, sz * (L.plinthD * 0.37));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinthTopY = L.plinthLowerH + 0.018 * S;
    const trayMesh = markNamedPart(makeMesh(
        'pen_velvet_tray',
        makeRecessedPanel(L.plinthW * 0.88, L.trayH, L.plinthD * 0.80, 0.032 * S, 0.016 * S, 0.006 * S, { upAxis: '+y' }),
        matVelvet
    ));
    trayMesh.position.set(0, plinthTopY + L.trayH * 0.5 - 0.006 * S, 0);
    animGroup.add(trayMesh);

    const glowStrip = makeMesh(
        'pen_plinth_glow_strip',
        makeRoundedBox(L.plinthW * 0.62, 0.010 * S, 0.014 * S, 0.003 * S, 2, 2.4),
        matGlow,
        false
    );
    glowStrip.position.set(0, plinthTopY + 0.001 * S, L.plinthD * 0.445);
    animGroup.add(glowStrip);

    // Front Spec Plaque (Zero Burial via mountOnBounds + mountSurfaceDecal)
    const plaqueHousing = markNamedPart(makeMesh(
        'pen_plaque_bezel',
        makeRoundedBox(0.32 * S, 0.078 * S, 0.036 * S, 0.010 * S, 2, 2.6),
        matMetal
    ));
    mountOnBounds(plaqueHousing, plinthLower, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_pen_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#12161E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F7F3EA';
        ctx2d.font = 'bold 34px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ATELIER NO. 01', w * 0.5, h * 0.37, w - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = '600 22px sans-serif';
        ctx2d.fillText('18K GOLD NIB · EDITION', w * 0.5, h * 0.70, w - 56);
    }, {
        width: 512, height: 150,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('pen_plaque_face', plaqueHousing, matPlaque, [0.275 * S, 0.056 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Rear Inspection Detail (BACK 3/4 Polish)
    const rearPlate = makeMesh(
        'pen_rear_spec_plate',
        makeRecessedPanel(0.34 * S, 0.064 * S, 0.026 * S, 0.020 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }),
        matMetal
    );
    mountOnBounds(rearPlate, plinthLower, '-z', 0.008 * S, [0, 0, 0], animGroup);
    const screwGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.014 * S, 6);
    for (const sx of [-1, 1]) {
        const screw = makeMesh(`pen_rear_screw_${sx > 0 ? 'l' : 'r'}`, screwGeo, matInlay);
        screw.rotation.x = Math.PI * 0.5;
        screw.position.set(sx * 0.145 * S, plinthLower.position.y, -L.plinthD * 0.5 - 0.016 * S);
        animGroup.add(screw);
    }
    screwGeo.dispose();

    const trayFloorY = plinthTopY + L.trayH - 0.020 * S;

    // 2. Twin Sculpted Brass Pen Cradles (Solved to Pen Centerline)
    const penYAt = (xLocal) => L.penCenterY + xLocal * Math.sin(L.penTiltRad);
    for (const [idx, sx] of [-1, 1].entries()) {
        const cx = sx * L.cradleSpanX;
        const targetBottomY = penYAt(cx) - L.rBarrel * 0.94;
        const postH = Math.max(0.05 * S, targetBottomY - (trayFloorY - 0.010 * S));
        const cradleTag = idx === 0 ? 'l' : 'r';

        const postGeo = makeLatheProfile([
            [0, 0], [0.044 * S, 0], [0.044 * S, 0.014 * S],
            [0.024 * S, 0.026 * S], [0.018 * S, postH * 0.55],
            [0.028 * S, postH - 0.012 * S], [0.032 * S, postH], [0, postH]
        ], 18);
        const post = markNamedPart(makeMesh(`pen_cradle_post_${cradleTag}`, postGeo, matMetal));
        post.position.set(cx, trayFloorY - 0.010 * S, L.penZ);
        animGroup.add(post);

        const yokeGroup = makeGroup(`pen_cradle_yoke_${cradleTag}`);
        yokeGroup.position.set(cx, targetBottomY, L.penZ);
        yokeGroup.rotation.z = L.penTiltRad;
        const yokeBase = makeMesh(`pen_cradle_saddle_${cradleTag}`, makeRoundedBox(0.042 * S, 0.018 * S, L.rBarrel * 2.15, 0.006 * S, 2, 2.4), matMetal);
        yokeBase.position.set(0, -0.002 * S, 0);
        yokeGroup.add(yokeBase);
        for (const sz of [-1, 1]) {
            const cheek = makeMesh(
                `pen_cradle_cheek_${cradleTag}_${sz > 0 ? 'f' : 'b'}`,
                makeRoundedBox(0.038 * S, L.rBarrel * 0.92, 0.016 * S, 0.005 * S, 2, 2.4),
                matVelvet
            );
            cheek.position.set(0, L.rBarrel * 0.44, sz * (L.rBarrel * 1.02));
            yokeGroup.add(cheek);
        }
        animGroup.add(yokeGroup);
    }

    // 3. Rotating Atelier Crest Medallion (core_pivot with idleMotion)
    const crestX = L.plinthW * 0.34;
    const crestZ = -L.plinthD * 0.16;
    const crestPinH = 0.095 * S;
    const crestPinGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.030 * S, 0.014 * S],
        [0.012 * S, 0.026 * S], [0.012 * S, crestPinH], [0, crestPinH]
    ], 16);
    const crestPin = makeMesh('pen_crest_pedestal', crestPinGeo, matMetal);
    crestPin.position.set(crestX, trayFloorY - 0.010 * S, crestZ);
    animGroup.add(crestPin);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [crestX, trayFloorY + crestPinH + L.rCrest * 0.72, crestZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const crestRingGeo = new THREE.TorusGeometry(L.rCrest, 0.010 * S, 8, 24);
    const crestRing = makeMesh('pen_crest_ring', crestRingGeo, matMetal);
    crestRingGeo.dispose();
    const crestGem = makeMesh(
        'pen_crest_gem',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCrest * 0.62, 0))),
        matGlow,
        false
    );
    corePivot.add(crestRing, crestGem);

    // 4. Hero Fountain Pen Assembly (Zeroed pen_pivot -> pen_tilt_offset)
    const penPivot = markNamedPart(mountPivotAtLocal('pen_pivot', animGroup, [0, L.penCenterY, L.penZ], {
        role: 'showcase_display', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-24, 24] }
    }));
    const penHost = makeOffsetGroup(penPivot, 'pen_tilt_offset', { rot: [0, 0, L.penTiltRad] });

    const bScale = L.BL;
    const barrelStartX = -0.34 * bScale * S;
    const barrelEndX = 0.14 * bScale * S;
    const barrelSpan = barrelEndX - barrelStartX;

    // 4a. Lacquered Cigar Barrel (Lathe +Y rotated -90 deg Z -> +X)
    const barrelGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 0.56, 0.008 * S],
        [L.rBarrel * 0.78, barrelSpan * 0.10],
        [L.rBarrel * 0.94, barrelSpan * 0.28],
        [L.rBarrel, barrelSpan * 0.58],
        [L.rBarrel * 0.97, barrelSpan * 0.88],
        [L.rBarrel * 0.88, barrelSpan],
        [0, barrelSpan]
    ], 28);
    const barrelMesh = markNamedPart(makeMesh('pen_barrel_body', barrelGeo, matBarrel));
    barrelMesh.rotation.z = -Math.PI * 0.5;
    barrelMesh.position.set(barrelStartX, 0, 0);
    penHost.add(barrelMesh);

    // 4b. Tail Blind Cap, Piston Ring & Jewel
    const tailLen = 0.068 * S;
    const tailGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 0.34, 0.008 * S],
        [L.rBarrel * 0.54, 0.022 * S],
        [L.rBarrel * 0.64, tailLen * 0.72],
        [L.rBarrel * 0.68, tailLen],
        [0, tailLen]
    ], 24);
    const tailMesh = makeMesh('pen_tail_finial', tailGeo, matBarrel);
    tailMesh.rotation.z = -Math.PI * 0.5;
    tailMesh.position.set(barrelStartX - tailLen + 0.010 * S, 0, 0);
    penHost.add(tailMesh);

    const pistonRingGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 0.74, 0], [L.rBarrel * 0.76, 0.012 * S], [L.rBarrel * 0.74, 0.016 * S], [0, 0.016 * S]
    ], 24);
    const pistonRing = makeMesh('pen_piston_ring', pistonRingGeo, matMetal);
    pistonRing.rotation.z = -Math.PI * 0.5;
    pistonRing.position.set(barrelStartX - 0.006 * S, 0, 0);
    penHost.add(pistonRing);

    const tailJewel = makeMesh('pen_tail_jewel', new THREE.SphereGeometry(L.rBarrel * 0.28, 12, 8), matMetal);
    tailJewel.position.set(barrelStartX - tailLen + 0.006 * S, 0, 0);
    penHost.add(tailJewel);

    // 4c. Ink View Window + Glowing Ink Core + Framing Brass Rings
    const winLen = 0.044 * S;
    const winStartX = barrelEndX - 0.004 * S;
    const inkCoreGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 0.74, 0], [L.rBarrel * 0.74, winLen], [0, winLen]
    ], 20);
    const inkCore = makeMesh('pen_ink_window_core', inkCoreGeo, matInkCore, false);
    inkCore.rotation.z = -Math.PI * 0.5;
    inkCore.position.set(winStartX, 0, 0);

    const inkGlassGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 0.87, 0], [L.rBarrel * 0.87, winLen], [0, winLen]
    ], 24);
    const inkGlass = makeMesh('pen_ink_window_glass', inkGlassGeo, matGlass, false);
    inkGlass.rotation.z = -Math.PI * 0.5;
    inkGlass.position.set(winStartX, 0, 0);
    penHost.add(inkCore, inkGlass);

    const winRingGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 0.94, 0], [L.rBarrel * 0.96, 0.006 * S], [L.rBarrel * 0.94, 0.012 * S], [0, 0.012 * S]
    ], 24);
    const winRingA = makeMesh('pen_window_ring_rear', winRingGeo, matMetal);
    winRingA.rotation.z = -Math.PI * 0.5;
    winRingA.position.set(winStartX - 0.006 * S, 0, 0);
    const winRingB = makeMesh('pen_window_ring_front', winRingGeo, matMetal);
    winRingB.rotation.z = -Math.PI * 0.5;
    winRingB.position.set(winStartX + winLen - 0.004 * S, 0, 0);
    penHost.add(winRingA, winRingB);

    // 4d. Wide Triple-Grooved Center Trim Band
    const centerBandGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 1.03, 0],
        [L.rBarrel * 1.05, 0.008 * S],
        [L.rBarrel * 1.00, 0.013 * S],
        [L.rBarrel * 1.06, 0.022 * S],
        [L.rBarrel * 1.06, 0.034 * S],
        [L.rBarrel * 1.00, 0.043 * S],
        [L.rBarrel * 1.05, 0.048 * S],
        [L.rBarrel * 1.03, 0.056 * S],
        [0, 0.056 * S]
    ], 28);
    const centerBand = markNamedPart(makeMesh('pen_center_band', centerBandGeo, matMetal));
    centerBand.rotation.z = -Math.PI * 0.5;
    centerBand.position.set(barrelStartX + barrelSpan * 0.72, 0, 0);
    penHost.add(centerBand);

    // 4e. Concave Ergonomic Grip Section & Thread Collar
    const gripStartX = winStartX + winLen - 0.002 * S;
    const gripLen = 0.115 * bScale * S;
    const gripGeo = makeLatheProfile([
        [0, 0],
        [L.rGrip * 1.08, 0],
        [L.rGrip * 0.96, gripLen * 0.22],
        [L.rGrip * 0.84, gripLen * 0.58],
        [L.rGrip * 0.88, gripLen * 0.86],
        [L.rGrip * 0.94, gripLen * 0.95],
        [L.rGrip * 0.82, gripLen],
        [0, gripLen]
    ], 24);
    const gripMesh = markNamedPart(makeMesh('pen_grip_section', gripGeo, matGrip));
    gripMesh.rotation.z = -Math.PI * 0.5;
    gripMesh.position.set(gripStartX, 0, 0);
    penHost.add(gripMesh);

    const gripLipGeo = makeLatheProfile([
        [0, 0], [L.rGrip * 0.96, 0], [L.rGrip * 0.98, 0.008 * S], [L.rGrip * 0.92, 0.012 * S], [0, 0.012 * S]
    ], 24);
    const gripLip = makeMesh('pen_grip_lip_ring', gripLipGeo, matMetal);
    gripLip.rotation.z = -Math.PI * 0.5;
    gripLip.position.set(gripStartX + gripLen - 0.010 * S, 0, 0);
    penHost.add(gripLip);

    // 4f. Sculpted 18K Two-Tone Fountain Nib & Finned Ebonite Feed (Visible when not closed)
    const nibStartX = gripStartX + gripLen - 0.008 * S;
    const nibLen = 0.165 * S;
    if (capMode !== 'closed') {
        const nibShieldProfile = [
            [-0.95, -0.35], [-0.55, 0.28], [0, 0.52], [0.55, 0.28], [0.95, -0.35],
            [0.82, -0.45], [0.46, 0.08], [0, 0.28], [-0.46, 0.08], [-0.82, -0.45]
        ];
        const nibPath = [
            [nibStartX, 0.004 * S, 0],
            [nibStartX + nibLen * 0.34, 0.006 * S, 0],
            [nibStartX + nibLen * 0.68, 0.003 * S, 0],
            [nibStartX + nibLen, -0.003 * S, 0]
        ];
        const nibGeo = makeLoftSurface(nibPath, [
            { t: 0.0, profile: nibShieldProfile, scaleX: 0.025 * S, scaleY: 0.028 * S },
            { t: 0.38, profile: nibShieldProfile, scaleX: 0.034 * S, scaleY: 0.036 * S },
            { t: 0.72, profile: nibShieldProfile, scaleX: 0.020 * S, scaleY: 0.022 * S },
            { t: 1.0, profile: nibShieldProfile, scaleX: 0.005 * S, scaleY: 0.006 * S }
        ], { tubularSeg: 14, radialSeg: 10, normalHint: [0, 0, 1], binormalHint: [0, 1, 0], smoothCapNormals: true });
        const nibMesh = markNamedPart(makeMesh('pen_gold_nib', nibGeo, matMetal));
        penHost.add(nibMesh);

        const nibInlay = makeMesh(
            'pen_nib_rhodium_inlay',
            makeRoundedBox(nibLen * 0.44, 0.006 * S, 0.020 * S, 0.002 * S, 2, 2.2),
            matInlay
        );
        nibInlay.position.set(nibStartX + nibLen * 0.36, 0.017 * S, 0);
        nibInlay.rotation.z = -0.06;
        penHost.add(nibInlay);

        const breatherGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.008 * S, 8);
        const breather = makeMesh('pen_nib_breather_hole', breatherGeo, matEbonite);
        breather.position.set(nibStartX + nibLen * 0.52, 0.017 * S, 0);
        breatherGeo.dispose();

        const slit = makeMesh('pen_nib_tine_slit', makeRoundedBox(nibLen * 0.44, 0.004 * S, 0.0028 * S, 0.001 * S, 1, 2.0), matEbonite);
        slit.position.set(nibStartX + nibLen * 0.74, 0.010 * S, 0);
        slit.rotation.z = -0.14;

        const iridiumTip = makeMesh('pen_nib_iridium_tip', new THREE.SphereGeometry(0.0065 * S, 8, 6), matInlay);
        iridiumTip.position.set(nibStartX + nibLen + 0.002 * S, -0.003 * S, 0);
        penHost.add(breather, slit, iridiumTip);

        // Finned Ebonite Ink Feed
        const feedBody = makeMesh(
            'pen_ebonite_feed',
            makeRoundedBox(nibLen * 0.76, 0.022 * S, 0.028 * S, 0.007 * S, 2, 2.4, 0.72),
            matEbonite
        );
        feedBody.position.set(nibStartX + nibLen * 0.36, -0.008 * S, 0);
        feedBody.rotation.z = -0.05;
        penHost.add(feedBody);

        const finGeo = makeRoundedBox(0.007 * S, 0.014 * S, 0.032 * S, 0.002 * S, 1, 2.0);
        for (let i = 0; i < 5; i++) {
            const fin = makeMesh(`pen_feed_fin_${i + 1}`, finGeo, matEbonite);
            fin.position.set(nibStartX + (0.020 + i * 0.018) * S, -0.017 * S, 0);
            penHost.add(fin);
        }
        finGeo.dispose();
    }

    // 5. Sculpted Cap + Arched Spring Pocket Clip (3 Structural Modes)
    const capLen = 0.255 * bScale * S;
    let capPivot = null;
    if (capMode === 'closed') {
        capPivot = markNamedPart(mountPivotAtLocal('cap_pivot', penHost, [gripStartX - 0.006 * S, 0, 0], {
            role: 'pen_cap', kind: 'prismatic_slide', axes: ['x'], limitsMeters: { x: [0, 0.22 * S] }
        }));
    } else if (capMode === 'posted') {
        capPivot = markNamedPart(mountPivotAtLocal('cap_pivot', penHost, [barrelStartX + 0.035 * S, 0, 0], {
            role: 'pen_cap', kind: 'prismatic_slide', axes: ['x'], limitsMeters: { x: [-0.22 * S, 0] }
        }));
    } else {
        const capRestX = 0.06 * S;
        const capRestZ = -L.plinthD * 0.20;
        const capRestBase = makeMesh(
            'pen_cap_side_rest',
            makeRoundedBox(0.18 * S, 0.032 * S, 0.11 * S, 0.010 * S, 2, 2.4),
            matMetal
        );
        capRestBase.position.set(capRestX, trayFloorY + 0.008 * S, capRestZ);
        animGroup.add(capRestBase);

        capPivot = markNamedPart(mountPivotAtLocal('cap_pivot', animGroup, [capRestX - capLen * 0.48, trayFloorY + 0.022 * S + L.rCap, capRestZ], {
            role: 'pen_cap', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
        }));
    }

    const capHost = makeOffsetGroup(capPivot, 'cap_pose_offset', {
        rot: [0, capMode === 'posted' ? Math.PI : 0, 0]
    });

    const capGeo = makeLatheProfile([
        [0, 0],
        [L.rCap, 0],
        [L.rCap * 1.01, capLen * 0.28],
        [L.rCap * 0.96, capLen * 0.72],
        [L.rCap * 0.84, capLen * 0.92],
        [L.rCap * 0.62, capLen],
        [0, capLen]
    ], 28);
    const capBody = markNamedPart(makeMesh('pen_cap_body', capGeo, matBarrel));
    capBody.rotation.z = -Math.PI * 0.5;
    capHost.add(capBody);

    const capLipGeo = makeLatheProfile([
        [0, 0],
        [L.rCap * 1.04, 0],
        [L.rCap * 1.06, 0.012 * S],
        [L.rCap * 1.02, 0.018 * S],
        [L.rCap * 1.05, 0.026 * S],
        [L.rCap * 1.03, 0.034 * S],
        [0, 0.034 * S]
    ], 28);
    const capLip = makeMesh('pen_cap_lip_ring', capLipGeo, matMetal);
    capLip.rotation.z = -Math.PI * 0.5;
    capHost.add(capLip);

    const capCrownGeo = makeLatheProfile([
        [0, 0],
        [L.rCap * 0.68, 0],
        [L.rCap * 0.66, 0.018 * S],
        [L.rCap * 0.44, 0.030 * S],
        [0, 0.034 * S]
    ], 24);
    const capCrown = makeMesh('pen_cap_crown', capCrownGeo, matMetal);
    capCrown.rotation.z = -Math.PI * 0.5;
    capCrown.position.set(capLen - 0.006 * S, 0, 0);
    capHost.add(capCrown);

    const capJewel = makeMesh('pen_cap_crown_jewel', new THREE.SphereGeometry(L.rCap * 0.28, 10, 8), matInlay);
    capJewel.position.set(capLen + 0.024 * S, 0, 0);
    capHost.add(capJewel);

    // Sculpted Arched Pocket Clip (makeTaperedTube with widthHint: [0, 0, 1])
    const clipPts = [
        [capLen - 0.016 * S, L.rCap * 0.58, 0],
        [capLen - 0.024 * S, L.rCap * 1.18, 0],
        [capLen * 0.64, L.rCap * 1.24, 0],
        [capLen * 0.30, L.rCap * 1.18, 0],
        [capLen * 0.16, L.rCap * 1.08, 0]
    ];
    const clipGeo = makeTaperedTube(clipPts, [0.011 * S, 0.013 * S, 0.011 * S, 0.009 * S, 0.008 * S], 18, 10, {
        profile: 'strap', aspect: 0.42, widthHint: [0, 0, 1]
    });
    const clipMesh = markNamedPart(makeMesh('pen_pocket_clip', clipGeo, matMetal));
    const clipBall = makeMesh('pen_clip_roller_ball', new THREE.SphereGeometry(0.014 * S, 10, 8), matMetal);
    clipBall.position.set(capLen * 0.15, L.rCap * 1.06, 0);
    capHost.add(clipMesh, clipBall);

    // 6. Optional Faceted Crystal Inkwell (Structural Knob: hasInkwell)
    if (hasInkwell) {
        const inkX = -L.plinthW * 0.30;
        const inkZ = -L.plinthD * 0.14;
        const inkBaseY = trayFloorY - 0.008 * S;

        const bottleGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [L.rInkwell * 0.86, 0],
            [L.rInkwell, 0.024 * S],
            [L.rInkwell * 0.96, L.inkwellH * 0.56],
            [L.rInkwell * 0.66, L.inkwellH * 0.80],
            [L.rInkwell * 0.50, L.inkwellH * 0.86],
            [L.rInkwell * 0.50, L.inkwellH],
            [0, L.inkwellH]
        ], 8)));
        const inkBottle = markNamedPart(makeMesh('pen_inkwell_bottle', bottleGeo, matGlass, false));
        inkBottle.position.set(inkX, inkBaseY, inkZ);
        animGroup.add(inkBottle);

        const liquidGeo = makeLatheProfile([
            [0, 0],
            [L.rInkwell * 0.72, 0],
            [L.rInkwell * 0.82, 0.018 * S],
            [L.rInkwell * 0.78, L.inkwellH * 0.48],
            [L.rInkwell * 0.54, L.inkwellH * 0.58],
            [0, L.inkwellH * 0.58]
        ], 16);
        const inkLiquid = makeMesh('pen_inkwell_liquid', liquidGeo, matInkCore, false);
        inkLiquid.position.set(inkX, inkBaseY + 0.014 * S, inkZ);
        animGroup.add(inkLiquid);

        const collarGeo = makeLatheProfile([
            [0, 0], [L.rInkwell * 0.58, 0], [L.rInkwell * 0.60, 0.022 * S], [L.rInkwell * 0.54, 0.032 * S], [0, 0.032 * S]
        ], 18);
        const inkCollar = makeMesh('pen_inkwell_collar', collarGeo, matMetal);
        inkCollar.position.set(inkX, inkBaseY + L.inkwellH * 0.82, inkZ);

        const capH = 0.056 * S;
        const rLid = L.rInkwell * 0.56;
        const inkLidGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [rLid, 0], [rLid * 1.03, capH * 0.20],
            [rLid * 1.03, capH * 0.82], [rLid * 0.90, capH], [0, capH]
        ], 8)));
        const inkLid = markNamedPart(makeMesh('pen_inkwell_cap', inkLidGeo, matMetal));
        inkLid.position.set(inkX, inkBaseY + L.inkwellH - 0.008 * S, inkZ);
        animGroup.add(inkCollar, inkLid);

        const matSeal = makeCanvasDecal('mat_inkwell_seal_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.barrel;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = pal.metal;
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.fillStyle = '#F7F3EA';
            ctx2d.font = 'bold 74px Georgia, serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('A', w * 0.5, h * 0.52, w * 0.56);
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.20 });
        mountSurfaceDecal('pen_inkwell_seal', inkLid, matSeal, [rLid * 1.56, rLid * 1.56], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // 7. Standard Web3D Showcase Socket & Physics Collider
    addSocket('label_anchor', animGroup, [0, L.labelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_executive_pen_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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