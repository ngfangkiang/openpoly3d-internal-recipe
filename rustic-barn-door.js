// Asset: rustic_barn_door | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m grid-locked modular double-leaf rustic barn door with articulated outward hinges,
// selectable timber bracing, recessed vestibule, and day/night gooseneck barn lantern.

export const meta = {
    id: 'rustic_barn_door',
    name: 'Rustic Barn Door',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall'],
    sceneTags: ['barn', 'door', 'farm', 'modular', 'timber', 'rustic', 'gate'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_red', options: ['heritage_red', 'weathered_oak', 'sage_farmhouse'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        braceStyle: { type: 'select', group: 'structure', default: 'x_brace', options: ['x_brace', 'z_brace', 'chevron'] },
        hasOverheadLantern: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Heritage Red Barn Door',
            values: { colorway: 'heritage_red', accentColor: '', wallHeight: 3.0, braceStyle: 'x_brace', hasOverheadLantern: true, openAmount: 0.25, nightMode: false }
        },
        compact_min: {
            label: 'Low Weathered Oak',
            values: { colorway: 'weathered_oak', accentColor: '', wallHeight: 2.6, braceStyle: 'z_brace', hasOverheadLantern: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Open Hayloft Gate',
            values: { colorway: 'heritage_red', accentColor: '', wallHeight: 3.4, braceStyle: 'x_brace', hasOverheadLantern: true, openAmount: 0.85, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern Lit Dusk',
            values: { colorway: 'heritage_red', accentColor: '#FF9E2C', wallHeight: 3.0, braceStyle: 'z_brace', hasOverheadLantern: true, openAmount: 0.5, nightMode: true }
        },
        alt_silhouette: {
            label: 'Sage Farmhouse Chevron',
            values: { colorway: 'sage_farmhouse', accentColor: '#FFD166', wallHeight: 3.2, braceStyle: 'chevron', hasOverheadLantern: true, openAmount: 0.35, nightMode: false }
        }
    },
    relatedAssets: ['timber_barn_wall', 'hayloft_window_module', 'wooden_farm_fence', 'rustic_windmill_silo'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_red', 'weathered_oak', 'sage_farmhouse'], 'heritage_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const braceStyle = pick(options.braceStyle, ['x_brace', 'z_brace', 'chevron'], 'x_brace');
    const hasOverheadLantern = options.hasOverheadLantern !== undefined ? Boolean(options.hasOverheadLantern) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, braceStyle, hasOverheadLantern, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        heritage_red: {
            siding: '#9E332B',
            door: '#B53D34',
            trim: '#EFE6D5',
            darkWood: '#5A3A24',
            stone: '#7B8088',
            iron: '#31363E',
            brass: '#D4A24C',
            glow: '#FF9E2C'
        },
        weathered_oak: {
            siding: '#8A6340',
            door: '#9C714A',
            trim: '#634328',
            darkWood: '#462E1B',
            stone: '#787A75',
            iron: '#2E333A',
            brass: '#C99642',
            glow: '#FFAE42'
        },
        sage_farmhouse: {
            siding: '#5E7A66',
            door: '#6D8C75',
            trim: '#F2ECE1',
            darkWood: '#543D2B',
            stone: '#82878E',
            iron: '#343A42',
            brass: '#D8AB55',
            glow: '#FFD166'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallW = 2.0;
    const wallD = 0.34;
    const plinthH = 0.34;
    const corniceH = 0.18;
    const doorW = 1.32;
    const doorH = 2.04;
    const sidePierW = (wallW - doorW) * 0.5;
    const headerH = wallHeight - corniceH - doorH;
    const leafW = (doorW - 0.06) * 0.5;
    const leafH = doorH - 0.04;
    const leafD = 0.058;

    const L = strictLayout({
        wallW,
        wallH: wallHeight,
        wallD,
        plinthH,
        corniceH,
        doorW,
        doorH,
        sidePierW,
        headerH,
        leafW,
        leafH,
        leafD,
        hasOverheadLantern
    });

    const smoothVal = roleProfile.smoothness || 2.45;
    const matSiding = makeMat('mat_barn_siding', 'wood_natural', {
        color: pal.siding, roughness: 0.76, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matDoor = makeMat('mat_barn_door', 'wood_natural', {
        color: pal.door, roughness: 0.72, metalness: 0.03
    });
    const matTrim = makeMat('mat_barn_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.66, metalness: 0.03, microKind: 'wood', aoYRange: [0, L.wallH]
    });
    const matDarkWood = makeMat('mat_barn_dark_wood', 'primary_surface', {
        color: pal.darkWood, roughness: 0.78, metalness: 0.02, microKind: 'wood', aoYRange: [0, L.wallH]
    });
    const matStone = makeMat('mat_barn_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_barn_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_barn_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_barn_glass', 'glass_clear', {
        color: '#CFE8F7', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.48, depthWrite: false
    });
    const matLanternGlow = makeMat('mat_barn_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_barn_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B281A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.strokeStyle = '#EFE6D5';
        ctx.lineWidth = 3;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 74px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BARN 04', w * 0.5, h * 0.52, w - 72);
    }, { width: 512, height: 160, roughness: 0.68, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_barn_siding) matByName.mat_barn_siding.color.set(p.siding);
        if (matByName.mat_barn_door) matByName.mat_barn_door.color.set(p.door);
        if (matByName.mat_barn_trim) matByName.mat_barn_trim.color.set(p.trim);
        if (matByName.mat_barn_dark_wood) matByName.mat_barn_dark_wood.color.set(p.darkWood);
        if (matByName.mat_barn_stone) matByName.mat_barn_stone.color.set(p.stone);
        if (matByName.mat_barn_iron) matByName.mat_barn_iron.color.set(p.iron);
        if (matByName.mat_barn_brass) matByName.mat_barn_brass.color.set(p.brass);
        if (matByName.mat_barn_lantern_glow) {
            matByName.mat_barn_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_barn_lantern_glow, g, 0.25);
            setNightEmissive(matByName.mat_barn_lantern_glow, g, 1.65);
        }
    });

    // 1. Primary Modular 2.000m Wall Piers, Plinths & Header (Flat X Mating Faces)
    const pierBodyH = L.wallH - L.corniceH - L.plinthH;
    const pierGeo = makeRoundedBox(L.sidePierW, pierBodyH, L.wallD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const plinthGeo = makeRoundedBox(L.sidePierW, L.plinthH, L.wallD + 0.044, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const battenGeo = makeRoundedBox(0.036, pierBodyH - 0.02, 0.018, 0.005, 1, 2.5);
    const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, L.doorH + 0.08, L.wallD + 0.056, 0.012, 1, 2.5));
    const rearGirtGeo = makeRoundedBox(L.sidePierW - 0.024, 0.11, 0.036, 0.008, 1, 2.5);

    const pierMeshes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);

        const plinth = markNamedPart(makeMesh(`wall_plinth_${tag}`, plinthGeo, matStone));
        plinth.position.set(px, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matSiding));
        pier.position.set(px, L.plinthH + pierBodyH * 0.5, 0);
        animGroup.add(pier);
        pierMeshes.push(pier);

        // Front & back vertical board-and-batten ribs kept strictly inside |x| <= 0.96
        const battenXs = [px - 0.085, px + 0.085];
        for (let bi = 0; bi < battenXs.length; bi++) {
            const bx = battenXs[bi];
            if (Math.abs(bx) < 0.96 && Math.abs(bx) > L.doorW * 0.5 + 0.06) {
                const bFront = makeMesh(`siding_batten_f_${tag}_${bi + 1}`, battenGeo, matSiding);
                bFront.position.set(bx, L.plinthH + pierBodyH * 0.5, L.wallD * 0.5 + 0.008);
                const bBack = makeMesh(`siding_batten_b_${tag}_${bi + 1}`, battenGeo, matSiding);
                bBack.position.set(bx, L.plinthH + pierBodyH * 0.5, -L.wallD * 0.5 - 0.008);
                animGroup.add(bFront, bBack);
            }
        }

        // Doorway timber casing jamb
        const jamb = markNamedPart(makeMesh(`door_jamb_${tag}`, jambGeo, matTrim));
        jamb.position.set(sgn * (L.doorW * 0.5 + 0.044), (L.doorH + 0.08) * 0.5, 0);
        animGroup.add(jamb);

        // Rear horizontal barn girts for back-3/4 depth
        for (const [gi, gy] of [[1, 0.92], [2, 1.82]]) {
            const girt = makeMesh(`rear_girt_${tag}_${gi}`, rearGirtGeo, matDarkWood);
            girt.position.set(px, gy, -L.wallD * 0.5 - 0.022);
            animGroup.add(girt);
        }
    }
    pierGeo.dispose();
    plinthGeo.dispose();
    battenGeo.dispose();
    jambGeo.dispose();
    rearGirtGeo.dispose();

    // Header wall panel above doorway (butt-aligned between side piers)
    const headerMesh = markNamedPart(makeMesh(
        'wall_header',
        makeRoundedBox(L.doorW, L.headerH, L.wallD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matSiding
    ));
    headerMesh.position.set(0, L.doorH + L.headerH * 0.5, 0);
    animGroup.add(headerMesh);

    // Header lintel beam & rear header tie-beam
    const lintelBeam = markNamedPart(makeMesh(
        'door_header_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.20, 0.13, L.wallD + 0.072, 0.014, 1, 2.5)),
        matTrim
    ));
    lintelBeam.position.set(0, L.doorH + 0.065, 0);
    animGroup.add(lintelBeam);

    // Overhanging eaves cornice (flat X mating faces locked to 2.000m)
    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.14, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0.02);
    animGroup.add(cornice);

    // Top eaves roof cap & decorative rafter tails for top-down & 3/4 silhouette
    const roofCap = makeMesh(
        'eaves_cap_board',
        makeRoundedBox(L.wallW - 0.012, 0.048, L.wallD + 0.18, 0.010, 1, 2.5),
        matDarkWood
    );
    roofCap.position.set(0, L.wallH - 0.024, 0.02);
    animGroup.add(roofCap);

    const rafterGeo = makeBeveledExtrude(
        [[-0.08, -0.045], [0.09, -0.045], [0.11, 0.045], [-0.08, 0.045]],
        0.056, 0.008, { axis: 'x', cornerRadius: 0.008 }
    );
    for (let ri = 0; ri < 5; ri++) {
        const rx = -0.82 + ri * 0.41;
        const rafter = makeMesh(`eaves_rafter_${ri + 1}`, rafterGeo, matDarkWood);
        rafter.position.set(rx, L.wallH - L.corniceH - 0.036, L.wallD * 0.5 + 0.02);
        animGroup.add(rafter);
    }
    rafterGeo.dispose();

    // 2. Recessed Barn Vestibule (Guarantees Zero BLIND_SEALED_DOOR)
    const vestibule = markNamedPart(makeMesh(
        'barn_vestibule',
        makeRecessedPanel(L.doorW - 0.02, L.doorH, 0.24, 0.06, 0.20, 0.010),
        matDarkWood
    ));
    vestibule.position.set(0, L.doorH * 0.5, -0.04);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    // Threshold timber sill at doorway floor
    const sill = markNamedPart(makeMesh(
        'door_threshold_sill',
        makeRoundedBox(L.doorW + 0.08, 0.038, L.wallD + 0.08, 0.008, 1, 2.5),
        matStone
    ));
    sill.position.set(0, 0.019, 0.01);
    animGroup.add(sill);

    // Decorative overhead wrought-iron barn rail with bolted standoffs
    const railY = L.doorH + 0.165;
    const railZ = L.wallD * 0.5 + 0.052;
    const ironRail = markNamedPart(makeMesh(
        'barn_overhead_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(1.86, 0.052, 0.022, 0.006, 1, 2.6)),
        matIron
    ));
    ironRail.position.set(0, railY, railZ);
    animGroup.add(ironRail);

    const rBolt = 0.018;
    const standoffGeo = new THREE.CylinderGeometry(rBolt, rBolt * 1.15, 0.055, 8);
    standoffGeo.rotateX(Math.PI * 0.5);
    for (let si = 0; si < 5; si++) {
        const sx = -0.80 + si * 0.40;
        const standoff = makeMesh(`rail_standoff_${si + 1}`, standoffGeo, matIron);
        standoff.position.set(sx, railY, railZ - 0.026);
        animGroup.add(standoff);
    }
    standoffGeo.dispose();

    // 3. Double Articulated Barn Doors (Zeroed Rest Pose + Outward Y Swing)
    const rRivet = 0.014;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
    const doorPivotList = [];

    for (const sgn of [-1, 1]) {
        const isLeftHinge = sgn > 0; // +X = character's left (viewer right); -X = character's right (viewer left)
        const tag = isLeftHinge ? 'l' : 'r';
        const hingeX = sgn * (L.doorW * 0.5 - 0.02);
        const dirInward = -sgn; // leaf extends from hinge toward center (X = 0)
        const swingSign = isLeftHinge ? 1 : -1;

        const doorPivot = markNamedPart(mountPivotAtLocal(
            `door_${tag}_pivot`,
            animGroup,
            [hingeX, 0, L.wallD * 0.5 + 0.008],
            {
                role: 'door_hinge',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['y'],
                limitsDeg: isLeftHinge ? { y: [0, 115] } : { y: [-115, 0] },
                defaultOpenRatio: openAmount
            }
        ));
        doorPivotList.push(doorPivot);

        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, {
            rot: [0, swingSign * openAmount * 1.55, 0]
        });

        const cx = dirInward * (L.leafW * 0.5);
        const cy = L.leafH * 0.5 + 0.028;

        // Main planked barn door panel
        const leafCore = markNamedPart(makeMesh(
            `barn_door_leaf_${tag}`,
            makeRoundedBox(L.leafW, L.leafH, L.leafD, 0.010, 2, 2.5),
            matDoor
        ));
        leafCore.position.set(cx, cy, 0);
        doorOff.add(leafCore);

        // Recessed vertical plank seams (raised perimeter frame stiles & rails)
        const stileW = 0.088;
        const railH = 0.095;
        const frameD = L.leafD + 0.024;
        const stileGeo = makeRoundedBox(stileW, L.leafH - 0.01, frameD, 0.008, 1, 2.5);
        for (const [si, sx] of [[1, dirInward * (stileW * 0.5 + 0.004)], [2, dirInward * (L.leafW - stileW * 0.5 - 0.004)]]) {
            const stile = makeMesh(`door_stile_${tag}_${si}`, stileGeo, matTrim);
            stile.position.set(sx, cy, 0);
            doorOff.add(stile);
        }
        stileGeo.dispose();

        const innerSpanW = L.leafW - stileW * 2 - 0.004;
        const hRailGeo = makeRoundedBox(innerSpanW, railH, frameD - 0.004, 0.008, 1, 2.5);
        for (const [ri, ry] of [[1, 0.028 + railH * 0.5], [2, cy], [3, 0.028 + L.leafH - railH * 0.5]]) {
            const hRail = makeMesh(`door_rail_${tag}_${ri}`, hRailGeo, matTrim);
            hRail.position.set(cx, ry, 0);
            doorOff.add(hRail);
        }
        hRailGeo.dispose();

        // Selectable structural timber bracing (x_brace / z_brace / chevron)
        const bayH = (L.leafH - railH * 3) * 0.5;
        const bayCentersY = [0.028 + railH + bayH * 0.5, cy + railH * 0.5 + bayH * 0.5];
        const diagLen = Math.hypot(innerSpanW - 0.03, bayH - 0.03);
        const diagAng = Math.atan2(bayH - 0.03, innerSpanW - 0.03);

        for (let bi = 0; bi < bayCentersY.length; bi++) {
            const by = bayCentersY[bi];
            if (braceStyle === 'x_brace') {
                const bar1 = makeMesh(`door_brace_${tag}_${bi}_a`, makeRoundedBox(diagLen, 0.068, 0.020, 0.006, 1, 2.5), matTrim);
                bar1.position.set(cx, by, L.leafD * 0.5 + 0.006);
                bar1.rotation.z = diagAng;

                const bar2 = makeMesh(`door_brace_${tag}_${bi}_b`, makeRoundedBox(diagLen, 0.068, 0.018, 0.006, 1, 2.5), matTrim);
                bar2.position.set(cx, by, L.leafD * 0.5 + 0.014);
                bar2.rotation.z = -diagAng;

                const boss = makeMesh(`door_brace_boss_${tag}_${bi}`, bakeConvexEdgeHighlight(makeRoundedBox(0.082, 0.082, 0.016, 0.008, 1, 2.6)), matIron);
                boss.position.set(cx, by, L.leafD * 0.5 + 0.022);
                boss.rotation.z = Math.PI * 0.25;
                doorOff.add(bar1, bar2, boss);
            } else if (braceStyle === 'z_brace') {
                const bar = makeMesh(`door_zbrace_${tag}_${bi}`, makeRoundedBox(diagLen, 0.078, 0.020, 0.006, 1, 2.5), matTrim);
                bar.position.set(cx, by, L.leafD * 0.5 + 0.008);
                bar.rotation.z = (bi === 0 ? 1 : -1) * sgn * diagAng;
                doorOff.add(bar);
            } else {
                // Chevron herringbone slats
                const slatLen = Math.hypot(innerSpanW * 0.5 - 0.01, bayH * 0.28);
                const slatAng = Math.atan2(bayH * 0.28, innerSpanW * 0.5 - 0.01);
                for (let ci = -1; ci <= 1; ci++) {
                    const cyOff = by + ci * (bayH * 0.26);
                    for (const cs of [-1, 1]) {
                        const slat = makeMesh(`door_chev_${tag}_${bi}_${ci + 2}_${cs > 0 ? 'a' : 'b'}`, makeRoundedBox(slatLen, 0.056, 0.018, 0.005, 1, 2.5), matTrim);
                        slat.position.set(cx + cs * (innerSpanW * 0.24), cyOff, L.leafD * 0.5 + 0.008);
                        slat.rotation.z = -cs * slatAng;
                        doorOff.add(slat);
                    }
                }
            }
        }

        // Forged iron strap hinges + domed 1.5x rivets
        const strapW = L.leafW * 0.62;
        const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(strapW, 0.068, 0.018, 0.006, 1, 2.7));
        const knuckleGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.14, 8);
        for (const [hi, hy] of [[1, 0.36], [2, 1.66]]) {
            const strap = makeMesh(`door_hinge_strap_${tag}_${hi}`, strapGeo, matIron);
            strap.position.set(dirInward * (strapW * 0.5 + 0.01), hy, L.leafD * 0.5 + 0.018);
            doorOff.add(strap);

            const knuckle = makeMesh(`door_hinge_knuckle_${tag}_${hi}`, knuckleGeo, matIron);
            knuckle.position.set(0, hy, L.leafD * 0.5 + 0.014);
            doorOff.add(knuckle);

            for (let rv = 0; rv < 3; rv++) {
                const rivet = makeMesh(`door_rivet_${tag}_${hi}_${rv + 1}`, rivetGeo, matBrass);
                rivet.position.set(dirInward * (0.09 + rv * 0.12), hy, L.leafD * 0.5 + 0.028);
                doorOff.add(rivet);
            }
        }
        strapGeo.dispose();
        knuckleGeo.dispose();

        // Heavy forged barn pull handle near center meeting stile
        const handleX = dirInward * (L.leafW - 0.072);
        const handlePlate = makeMesh(`door_handle_plate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.26, 0.016, 0.006, 1, 2.6)), matIron);
        handlePlate.position.set(handleX, 1.02, L.leafD * 0.5 + 0.016);
        doorOff.add(handlePlate);

        const handlePts = [
            [handleX, 0.92, L.leafD * 0.5 + 0.02],
            [handleX, 0.94, L.leafD * 0.5 + 0.082],
            [handleX, 1.10, L.leafD * 0.5 + 0.082],
            [handleX, 1.12, L.leafD * 0.5 + 0.02]
        ];
        const rHandle = 0.014;
        const handleBar = makeMesh(`door_handle_grip_${tag}`, makeTaperedTube(handlePts, rHandle, 12, 8), matIron);
        doorOff.add(handleBar);

        addAutoCollider(doorOff, { name: `col_door_${tag}`, type: 'box', parentNode: doorOff, layer: 'architecture' });
    }
    rivetGeo.dispose();

    // 4. Optional Overhead Gooseneck Barn Lantern & Number Plaque
    const plaqueBoard = markNamedPart(makeMesh(
        'barn_plaque_board',
        bakeConvexEdgeHighlight(makeRoundedBox(0.62, 0.19, 0.032, 0.008, 1, 2.5)),
        matDarkWood
    ));
    plaqueBoard.position.set(0, L.doorH + 0.34, L.wallD * 0.5 + 0.014);
    animGroup.add(plaqueBoard);

    mountSurfaceDecal('barn_plaque_text', plaqueBoard, plaqueDecalMat, [0.56, 0.155], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    if (L.hasOverheadLantern) {
        const lampY = Math.min(L.wallH - L.corniceH - 0.12, L.doorH + 0.62);
        const lampZ = L.wallD * 0.5;
        const wallPlate = markNamedPart(makeMesh(
            'lantern_wall_plate',
            makeLatheProfile([[0, -0.012], [0.068, -0.012], [0.062, 0.014], [0, 0.014]], 12),
            matIron
        ));
        wallPlate.rotation.x = Math.PI * 0.5;
        wallPlate.position.set(0, lampY, lampZ + 0.01);
        animGroup.add(wallPlate);

        const armPts = [
            [0, lampY, lampZ + 0.012],
            [0, lampY + 0.09, lampZ + 0.14],
            [0, lampY + 0.11, lampZ + 0.28],
            [0, lampY + 0.02, lampZ + 0.34]
        ];
        const gooseArm = makeMesh('lantern_gooseneck_arm', makeTaperedTube(armPts, [0.016, 0.014, 0.013, 0.014], 14, 8), matIron);
        animGroup.add(gooseArm);

        // Watertight enamel barn dome shade
        const shadeGeo = makeLatheProfile([
            [0, 0.095],
            [0.038, 0.095],
            [0.056, 0.068],
            [0.145, 0.012],
            [0.165, 0.0],
            [0.155, -0.008],
            [0.048, 0.045],
            [0, 0.045]
        ], 16);
        const shade = markNamedPart(makeMesh('lantern_enamel_shade', shadeGeo, matIron));
        shade.position.set(0, lampY - 0.065, lampZ + 0.34);
        animGroup.add(shade);

        const rBulb = 0.046;
        const bulb = makeMesh('lantern_glow_bulb', new THREE.SphereGeometry(rBulb, 12, 10), matLanternGlow, false);
        bulb.position.set(0, lampY - 0.072, lampZ + 0.34);
        animGroup.add(bulb);

        const glassGlobe = makeMesh('lantern_glass_globe', new THREE.SphereGeometry(rBulb * 1.38, 12, 10), matGlass, false);
        glassGlobe.position.set(0, lampY - 0.072, lampZ + 0.34);
        animGroup.add(glassGlobe);
    }

    // 5. Standard Modular 2m Sockets & Physics Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.doorH + 0.34, L.wallD * 0.5 + 0.04], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(pierMeshes[0], { name: 'col_barn_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshes[1], { name: 'col_barn_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(headerMesh, { name: 'col_barn_header', type: 'box', parentNode: animGroup, layer: 'architecture' });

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