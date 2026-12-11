// Asset: capsule_hotel_pod | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized Japanese/futuristic sleeping capsule pod with outward-swinging viewport door,
// recessed cozy bedding interior, sliding under-berth luggage drawer, rear service panel, and optional ladder/HVAC.

export const meta = {
    id: 'capsule_hotel_pod',
    name: 'Capsule Hotel Pod',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['sleeping_pod', 'openable_door', 'openable_drawer', 'interior_shelter', 'surface_placement'],
    sceneTags: ['capsule_hotel', 'sleeping_pod', 'furniture', 'interior', 'tokyo', 'sci_fi', 'vinyl_chibi'],
    region: ['japan'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tokyo_ceramic', options: ['tokyo_ceramic', 'cyber_graphite', 'hinoki_zen'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        podWidth: { type: 'number', group: 'proportion', default: 1.32, min: 1.16, max: 1.52, step: 0.08 },
        accessoryKit: { type: 'select', group: 'structure', default: 'ladder_hvac', options: ['ladder_hvac', 'hvac_only', 'minimal'] },
        openAmount: { type: 'number', group: 'state', default: 0.55, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tokyo Ceramic Pod', values: { colorway: 'tokyo_ceramic', accentColor: '', podWidth: 1.32, accessoryKit: 'ladder_hvac', openAmount: 0.55, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sealed Pod', values: { colorway: 'tokyo_ceramic', accentColor: '', podWidth: 1.16, accessoryKit: 'minimal', openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Deluxe Wide Capsule', values: { colorway: 'cyber_graphite', accentColor: '', podWidth: 1.52, accessoryKit: 'ladder_hvac', openAmount: 0.85, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Neon Berth', values: { colorway: 'cyber_graphite', accentColor: '#00E5FF', podWidth: 1.32, accessoryKit: 'hvac_only', openAmount: 0.45, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Hinoki Zen Cabin', values: { colorway: 'hinoki_zen', accentColor: '#FF9E2C', podWidth: 1.40, accessoryKit: 'minimal', openAmount: 0.30, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['capsule_luggage_locker', 'tokyo_vending_kiosk', 'futuristic_wash_station', 'modular_pod_corridor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tokyo_ceramic', 'cyber_graphite', 'hinoki_zen'], 'tokyo_ceramic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const podWidth = clamp(options.podWidth, 1.16, 1.52, 1.32);
    const accessoryKit = pick(options.accessoryKit, ['ladder_hvac', 'hvac_only', 'minimal'], 'ladder_hvac');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.55);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, podWidth, accessoryKit, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tokyo_ceramic: { shell: '#ECEFF3', trim: '#3D4450', interior: '#D9DFE8', fabric: '#355A8A', pillow: '#F6F1E6', metal: '#B8C4D0', glass: '#8FD3F4', glow: '#FF9E2C', badgeBg: '#272E3A' },
        cyber_graphite: { shell: '#3A414C', trim: '#22262E', interior: '#2E343E', fabric: '#B83B4A', pillow: '#545C6A', metal: '#C2CDD8', glass: '#6EC8E8', glow: '#00E5FF', badgeBg: '#1A1F28' },
        hinoki_zen: { shell: '#E7DEC9', trim: '#7D5432', interior: '#D6C6A8', fabric: '#4B7756', pillow: '#F7F2E7', metal: '#D4A24C', glass: '#A2D8E6', glow: '#FF9E2C', badgeBg: '#4A3422' }
    };
    const pal = PALETTES[colorway] || PALETTES.tokyo_ceramic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasLadder = accessoryKit === 'ladder_hvac';
    const hasHvac = accessoryKit === 'ladder_hvac' || accessoryKit === 'hvac_only';

    const L = strictLayout({
        S,
        podW: podWidth * S,
        podH: 1.48 * S,
        podD: 2.06 * S,
        footH: 0.06 * S,
        plinthH: 0.36 * S,
        wallT: 0.095 * S,
        roofT: 0.11 * S,
        floorT: 0.055 * S,
        cabinH: 1.01 * S,
        innerW: (podWidth - 0.19) * S,
        innerD: (2.06 - 0.19) * S,
        mattressH: 0.14 * S,
        mattressTopY: (0.36 + 0.14) * S,
        entryW: podWidth * 0.64 * S,
        entryH: 0.84 * S,
        entryOffsetX: -0.07 * S,
        doorT: 0.052 * S,
        drawerW: podWidth * 0.72 * S,
        drawerH: 0.19 * S,
        drawerD: 0.66 * S,
        drawerStroke: 0.42 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const frontZ = L.podD * 0.5;
    const backZ = -L.podD * 0.5;
    const cabinBotY = L.plinthH;
    const cabinTopY = L.podH - L.roofT;
    const entryCenterX = L.entryOffsetX;
    const entryCenterY = cabinBotY + L.entryH * 0.5 + 0.04 * S;
    const doorHingeX = entryCenterX - L.entryW * 0.5;

    const matShell = makeMat('mat_pod_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.42, metalness: 0.04, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_pod_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'rubber'
    });
    const matInterior = makeMat('mat_pod_interior', 'primary_surface', {
        color: pal.interior, roughness: 0.64, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFabric = makeMat('mat_pod_fabric', 'cloth_accent', {
        color: pal.fabric, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPillow = makeMat('mat_pod_pillow', 'cloth_accent', {
        color: pal.pillow, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_pod_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_pod_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_pod_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_pod_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.badgeBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = glowHex;
        ctx.fillRect(36, 40, w - 72, 16);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 124px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('04B', w * 0.5, h * 0.46, w - 64);
        ctx.fillStyle = '#C8D4E2';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('SLEEP POD', w * 0.5, h * 0.72, w - 64);
        ctx.fillStyle = glowHex;
        ctx.fillRect(w * 0.28, h * 0.83, w * 0.44, 14);
    }, {
        width: 512, height: 512, transparent: false, roughness: 0.28, metalness: 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const consoleDecalMat = makeCanvasDecal('mat_pod_console_decal', (ctx, w, h) => {
        ctx.fillStyle = '#121822';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#314258';
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 104px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('22:30', w * 0.5, h * 0.30, w - 48);
        ctx.fillStyle = '#9BD8F4';
        ctx.font = 'bold 40px sans-serif';
        ctx.fillText('22C   QUIET', w * 0.5, h * 0.56, w - 48);
        for (let i = 0; i < 3; i++) {
            const bx = 74 + i * 132;
            ctx.fillStyle = i === 1 ? glowHex : '#28364A';
            ctx.fillRect(bx, h * 0.70, 96, 68);
        }
    }, {
        width: 512, height: 512, transparent: false, roughness: 0.16, metalness: 0.08,
        dayEmissive: '#44AADD', dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tokyo_ceramic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pod_shell) matByName.mat_pod_shell.color.set(p.shell);
        if (matByName.mat_pod_trim) matByName.mat_pod_trim.color.set(p.trim);
        if (matByName.mat_pod_interior) matByName.mat_pod_interior.color.set(p.interior);
        if (matByName.mat_pod_fabric) matByName.mat_pod_fabric.color.set(p.fabric);
        if (matByName.mat_pod_pillow) matByName.mat_pod_pillow.color.set(p.pillow);
        if (matByName.mat_pod_metal) matByName.mat_pod_metal.color.set(p.metal);
        if (matByName.mat_pod_glass) matByName.mat_pod_glass.color.set(p.glass);
        if (matByName.mat_pod_glow) {
            matByName.mat_pod_glow.color.set(g);
            setDayEmissive(matByName.mat_pod_glow, g, 0.28);
            setNightEmissive(matByName.mat_pod_glow, g, 1.55);
        }
        if (matByName.mat_pod_plaque_decal) {
            setDayEmissive(matByName.mat_pod_plaque_decal, g, 0.12);
            setNightEmissive(matByName.mat_pod_plaque_decal, g, 0.85);
        }
        if (matByName.mat_pod_console_decal) {
            setDayEmissive(matByName.mat_pod_console_decal, '#44AADD', 0.22);
            setNightEmissive(matByName.mat_pod_console_decal, g, 1.05);
        }
    });

    // ---- 1. Base Plinth & Leveling Feet (True Open Front Bay for Under-Berth Luggage Drawer) ----
    const rFootBot = 0.044 * S;
    const rFootTop = 0.056 * S;
    const footGeo = makeLatheProfile([[0, 0], [rFootBot, 0], [rFootTop, L.footH * 0.65], [rFootTop * 0.85, L.footH + 0.015 * S], [0, L.footH + 0.015 * S]], 12);
    const footCollarGeo = makeLatheProfile([[0, L.footH * 0.55], [rFootTop * 1.08, L.footH * 0.55], [rFootTop * 1.08, L.footH * 0.85], [0, L.footH * 0.85]], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.podW * 0.5 - 0.13 * S);
            const fz = sz * (L.podD * 0.5 - 0.18 * S);
            const foot = markNamedPart(makeMesh(`pod_foot_${tag}`, footGeo, matTrim));
            foot.position.set(fx, 0, fz);
            const collar = makeMesh(`pod_foot_collar_${tag}`, footCollarGeo, matMetal);
            collar.position.set(fx, 0, fz);
            animGroup.add(foot, collar);
        }
    }
    footGeo.dispose();
    footCollarGeo.dispose();

    const plinthBodyH = L.plinthH - L.footH;
    const plinthMidY = L.footH + plinthBodyH * 0.5;
    const plinthBackD = L.podD - L.drawerD - 0.08 * S;
    const plinthBack = markNamedPart(makeMesh('pod_plinth_rear', makeRoundedBox(L.podW - 0.02 * S, plinthBodyH, plinthBackD, 0.022 * S, 2, L.smooth), matTrim));
    plinthBack.position.set(0, plinthMidY, backZ + plinthBackD * 0.5 + 0.01 * S);
    animGroup.add(plinthBack);

    const plinthSideW = (L.podW - L.drawerW - 0.04 * S) * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pSide = makeMesh(`pod_plinth_cheek_${tag}`, makeRoundedBox(plinthSideW, plinthBodyH, L.drawerD + 0.06 * S, 0.018 * S, 2, L.smooth), matTrim);
        pSide.position.set(sgn * (L.podW * 0.5 - plinthSideW * 0.5 - 0.01 * S), plinthMidY, frontZ - (L.drawerD + 0.06 * S) * 0.5 - 0.01 * S);
        animGroup.add(pSide);
    }

    const plinthBaseShelf = makeMesh('pod_plinth_bottom_plate', makeRoundedBox(L.drawerW + 0.04 * S, 0.036 * S, L.drawerD + 0.05 * S, 0.008 * S, 1, 2.5), matTrim);
    plinthBaseShelf.position.set(0, L.footH + 0.018 * S, frontZ - (L.drawerD + 0.05 * S) * 0.5 - 0.01 * S);
    animGroup.add(plinthBaseShelf);

    // ---- 2. Hollow Capsule Cabin Shell (Floor Deck, Side Walls, Rear Bulkhead, G2 Rounded Roof) ----
    const floorDeck = markNamedPart(makeMesh('pod_floor_deck', makeRoundedBox(L.podW, L.floorT, L.podD, 0.024 * S, 2, L.smooth), matShell));
    floorDeck.position.set(0, cabinBotY - L.floorT * 0.5 + 0.008 * S, 0);
    animGroup.add(floorDeck);

    const sideWallH = L.cabinH + 0.02 * S;
    const sideWallY = cabinBotY + L.cabinH * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wall = markNamedPart(makeMesh(`pod_shell_wall_${tag}`, makeRoundedBox(L.wallT, sideWallH, L.podD - 0.02 * S, 0.028 * S, 2, L.smooth), matShell));
        wall.position.set(sgn * (L.podW * 0.5 - L.wallT * 0.5), sideWallY, 0);
        const sideBelt = makeMesh(`pod_side_trim_${tag}`, makeRoundedBox(0.018 * S, 0.065 * S, L.podD - 0.14 * S, 0.008 * S, 1, 2.5), matTrim);
        sideBelt.position.set(sgn * (L.podW * 0.5 + 0.004 * S), cabinBotY + 0.04 * S, 0);
        const sideBand = makeMesh(`pod_side_accent_${tag}`, makeRoundedBox(0.014 * S, 0.026 * S, L.podD - 0.24 * S, 0.006 * S, 1, 2.5), matMetal);
        sideBand.position.set(sgn * (L.podW * 0.5 + 0.003 * S), cabinTopY - 0.08 * S, 0);
        animGroup.add(wall, sideBelt, sideBand);
    }

    const backWall = markNamedPart(makeMesh('pod_shell_back', makeRoundedBox(L.innerW + 0.04 * S, sideWallH, L.wallT, 0.024 * S, 2, L.smooth), matShell));
    backWall.position.set(0, sideWallY, backZ + L.wallT * 0.5 + 0.008 * S);
    animGroup.add(backWall);

    const roofCanopy = markNamedPart(makeMesh('pod_shell_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.podW + 0.02 * S, L.roofT, L.podD + 0.02 * S, 0.046 * S, 3, 2.25)), matShell));
    roofCanopy.position.set(0, L.podH - L.roofT * 0.5, 0);
    animGroup.add(roofCanopy);

    for (const sgn of [-1, 1]) {
        const rib = makeMesh(`pod_roof_rib_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.065 * S, 0.028 * S, L.podD - 0.26 * S, 0.012 * S, 2, 2.4), matTrim);
        rib.position.set(sgn * (L.podW * 0.36), L.podH + 0.008 * S, 0);
        animGroup.add(rib);
    }

    // ---- 3. Front Entry Portal Fascia & Plaque ----
    const leftPierW = (L.podW * 0.5) - (entryCenterX + L.entryW * 0.5);
    const rightPierW = (entryCenterX - L.entryW * 0.5) - (-L.podW * 0.5);
    const frontPierL = markNamedPart(makeMesh('pod_front_pier_l', makeRoundedBox(leftPierW, sideWallH, L.wallT, 0.022 * S, 2, L.smooth), matShell));
    frontPierL.position.set(L.podW * 0.5 - leftPierW * 0.5, sideWallY, frontZ - L.wallT * 0.5 - 0.008 * S);
    const frontPierR = makeMesh('pod_front_pier_r', makeRoundedBox(rightPierW, sideWallH, L.wallT, 0.022 * S, 2, L.smooth), matShell);
    frontPierR.position.set(-L.podW * 0.5 + rightPierW * 0.5, sideWallY, frontZ - L.wallT * 0.5 - 0.008 * S);
    const transomH = cabinTopY - (entryCenterY + L.entryH * 0.5) + 0.02 * S;
    const frontTransom = makeMesh('pod_front_transom', makeRoundedBox(L.entryW + 0.04 * S, transomH, L.wallT, 0.018 * S, 2, L.smooth), matShell);
    frontTransom.position.set(entryCenterX, cabinTopY - transomH * 0.5 + 0.008 * S, frontZ - L.wallT * 0.5 - 0.008 * S);
    const sillH = (entryCenterY - L.entryH * 0.5) - cabinBotY + 0.02 * S;
    const frontSill = makeMesh('pod_front_sill', makeRoundedBox(L.entryW + 0.04 * S, sillH, L.wallT, 0.014 * S, 2, L.smooth), matTrim);
    frontSill.position.set(entryCenterX, cabinBotY + sillH * 0.5 - 0.006 * S, frontZ - L.wallT * 0.5 - 0.008 * S);
    animGroup.add(frontPierL, frontPierR, frontTransom, frontSill);

    const gasketTop = makeMesh('pod_entry_gasket_top', makeRoundedBox(L.entryW + 0.03 * S, 0.022 * S, 0.028 * S, 0.008 * S, 1, 2.5), matTrim);
    gasketTop.position.set(entryCenterX, entryCenterY + L.entryH * 0.5 + 0.006 * S, frontZ - 0.014 * S);
    animGroup.add(gasketTop);

    // Front Room Number Plaque mounted proudly on the wide +X pier
    const plaqueW = Math.min(leftPierW * 0.72, 0.22 * S);
    const plaqueH = 0.24 * S;
    const plaqueFrame = markNamedPart(makeMesh('pod_number_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.024 * S, 0.008 * S, 2, 2.5)), matTrim));
    mountOnBounds(plaqueFrame, frontPierL, '+z', 0.004 * S, [0, 0.16 * S, 0], animGroup);
    mountSurfaceDecal('pod_number_decal', plaqueFrame, plaqueDecalMat, [plaqueW * 0.84, plaqueH * 0.84], { face: '+z', surfaceOffset: 0.0045 });

    const keyReader = makeMesh('pod_keycard_reader', makeRoundedBox(plaqueW * 0.58, 0.095 * S, 0.022 * S, 0.007 * S, 1, 2.5), matTrim);
    mountOnBounds(keyReader, frontPierL, '+z', 0.004 * S, [0, -0.08 * S, 0], animGroup);
    const keyLed = makeMesh('pod_keycard_led', makeRoundedBox(plaqueW * 0.36, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.5), matGlow, false);
    mountOnBounds(keyLed, keyReader, '+z', 0.002 * S, [0, 0.022 * S, 0], animGroup);

    // ---- 4. Cozy Sleeping Interior (Mattress, Duvet, Pillows, Headboard, Control Console, Cove Lights) ----
    const mattress = markNamedPart(makeMesh('pod_mattress', makeRoundedBox(L.innerW - 0.03 * S, L.mattressH, L.innerD - 0.05 * S, 0.048 * S, 3, 2.2), matPillow));
    mattress.position.set(0, cabinBotY + L.mattressH * 0.5 - 0.005 * S, 0);
    animGroup.add(mattress);

    const duvetD = L.innerD * 0.60;
    const duvet = markNamedPart(makeMesh('pod_duvet', makeRoundedBox(L.innerW - 0.02 * S, 0.055 * S, duvetD, 0.026 * S, 3, 2.15), matFabric));
    duvet.position.set(0, L.mattressTopY + 0.018 * S, frontZ - L.wallT - duvetD * 0.5 - 0.04 * S);
    const duvetCuff = makeMesh('pod_duvet_cuff', makeRoundedBox(L.innerW - 0.03 * S, 0.046 * S, 0.16 * S, 0.022 * S, 2, 2.2), matPillow);
    duvetCuff.position.set(0, L.mattressTopY + 0.034 * S, duvet.position.z - duvetD * 0.5 + 0.05 * S);
    duvetCuff.rotation.x = 0.08;
    animGroup.add(duvet, duvetCuff);

    const pillowMain = markNamedPart(makeMesh('pod_pillow_main', makeRoundedBox(L.innerW * 0.56, 0.11 * S, 0.34 * S, 0.048 * S, 3, 2.15), matPillow));
    pillowMain.position.set(-0.04 * S, L.mattressTopY + 0.046 * S, backZ + L.wallT + 0.24 * S);
    pillowMain.rotation.set(0.14, 0.05, 0);
    const pillowAccent = makeMesh('pod_pillow_accent', makeRoundedBox(0.30 * S, 0.095 * S, 0.24 * S, 0.042 * S, 2, 2.15), matFabric);
    pillowAccent.position.set(L.innerW * 0.22, L.mattressTopY + 0.052 * S, backZ + L.wallT + 0.34 * S);
    pillowAccent.rotation.set(0.24, -0.32, -0.06);
    animGroup.add(pillowMain, pillowAccent);

    const headboard = makeMesh('pod_headboard_pad', makeRoundedBox(L.innerW - 0.06 * S, 0.44 * S, 0.055 * S, 0.024 * S, 2, 2.2), matInterior);
    headboard.position.set(0, L.mattressTopY + 0.26 * S, backZ + L.wallT + 0.026 * S);
    animGroup.add(headboard);

    // Recessed Interior Control Console on inner +X wall
    const ctrlPanel = markNamedPart(makeMesh('pod_ctrl_panel', makeRecessedPanel(0.036 * S, 0.24 * S, 0.32 * S, 0.024 * S, 0.016 * S, 0.006 * S, { upAxis: '-x' }), matTrim));
    ctrlPanel.position.set(L.innerW * 0.5 - 0.014 * S, L.mattressTopY + 0.28 * S, 0.05 * S);
    animGroup.add(ctrlPanel);
    mountSurfaceDecal('pod_ctrl_screen_decal', ctrlPanel, consoleDecalMat, [0.24 * S, 0.17 * S], { face: '-x', insideRecess: true, recessDepth: 0.016 * S, surfaceOffset: 0.004 });

    // Interior Reading Shelf & Cove LED Strips
    const intShelf = makeMesh('pod_interior_shelf', makeRoundedBox(0.16 * S, 0.026 * S, 0.42 * S, 0.008 * S, 1, 2.5), matInterior);
    intShelf.position.set(-L.innerW * 0.5 + 0.08 * S, L.mattressTopY + 0.24 * S, -0.22 * S);
    animGroup.add(intShelf);

    for (const sgn of [-1, 1]) {
        const cove = makeMesh(`pod_cove_light_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024 * S, 0.022 * S, L.innerD - 0.26 * S, 0.008 * S, 1, 2.5), matGlow, false);
        cove.position.set(sgn * (L.innerW * 0.5 - 0.032 * S), cabinTopY - 0.035 * S, 0);
        animGroup.add(cove);
    }

    // ---- 5. Articulated Outward-Swinging Capsule Door (door_r_pivot, hinged at -X jamb) ----
    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [doorHingeX, entryCenterY, frontZ - 0.008 * S], {
        role: 'door_hinge', kind: 'rigid_pivot', axes: ['y'],
        limitsDeg: { y: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorRPivot, 'door_open_offset', { rot: [0, -openAmount * 1.38, 0] });

    const doorPanel = markNamedPart(makeMesh('pod_door_panel', makeRecessedPanel(L.entryW - 0.012 * S, L.entryH - 0.012 * S, L.doorT, 0.095 * S, 0.022 * S, 0.010 * S, { face: '+z' }), matShell));
    doorPanel.position.set(L.entryW * 0.5, 0, 0);
    const doorViewportW = L.entryW - 0.22 * S;
    const doorViewportH = L.entryH - 0.22 * S;
    const doorGlass = markNamedPart(makeMesh('pod_door_viewport_glass', makeRoundedBox(doorViewportW, doorViewportH, 0.014 * S, 0.005 * S, 1, 2.5), matGlass, false));
    doorGlass.position.set(L.entryW * 0.5, 0, 0.002 * S);
    const doorBezel = makeMesh('pod_door_viewport_bezel', makeRecessedPanel(doorViewportW + 0.036 * S, doorViewportH + 0.036 * S, 0.028 * S, 0.022 * S, 0.020 * S, 0.006 * S, { face: '+z', omitBack: true }), matTrim);
    doorBezel.position.set(L.entryW * 0.5, 0, 0.010 * S);
    const doorHandleExt = makeMesh('pod_door_handle_ext', bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.18 * S, 0.038 * S, 0.008 * S, 2, 2.5)), matMetal);
    doorHandleExt.position.set(L.entryW - 0.055 * S, -0.02 * S, L.doorT * 0.5 + 0.014 * S);
    const doorHandleInt = makeMesh('pod_door_handle_int', makeRoundedBox(0.024 * S, 0.14 * S, 0.028 * S, 0.007 * S, 1, 2.5), matMetal);
    doorHandleInt.position.set(L.entryW - 0.055 * S, -0.02 * S, -L.doorT * 0.5 - 0.010 * S);
    const doorLed = makeMesh('pod_door_status_led', makeRoundedBox(doorViewportW * 0.45, 0.016 * S, 0.014 * S, 0.005 * S, 1, 2.5), matGlow, false);
    doorLed.position.set(L.entryW * 0.5, L.entryH * 0.5 - 0.048 * S, L.doorT * 0.5 + 0.004 * S);
    doorOff.add(doorPanel, doorGlass, doorBezel, doorHandleExt, doorHandleInt, doorLed);

    const rHinge = 0.016 * S;
    const hingeGeo = makeLatheProfile([[0, -0.042 * S], [rHinge, -0.042 * S], [rHinge, 0.042 * S], [0, 0.042 * S]], 10);
    for (const hy of [-L.entryH * 0.30, L.entryH * 0.30]) {
        const hMesh = makeMesh(`pod_door_hinge_${hy > 0 ? 'top' : 'bot'}`, hingeGeo, matMetal);
        hMesh.position.set(0, hy, 0.012 * S);
        doorOff.add(hMesh);
    }
    hingeGeo.dispose();

    // ---- 6. Sliding Under-Berth Luggage Drawer (drawer_luggage_pivot, prismatic_slide) ----
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_luggage_pivot', animGroup, [0, L.footH + 0.036 * S + L.drawerH * 0.5 + 0.01 * S, frontZ - 0.012 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount * 0.65
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * 0.65 * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('pod_drawer_box', makeRecessedPanel(L.drawerW - 0.016 * S, L.drawerH, L.drawerD, 0.024 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }), matInterior));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('pod_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.012 * S, L.drawerH + 0.016 * S, 0.032 * S, 0.010 * S, 2, 2.45)), matShell);
    drawerFront.position.set(0, 0, 0.006 * S);
    const drawerPull = makeMesh('pod_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.024 * S, 0.028 * S, 0.007 * S, 1, 2.5)), matMetal);
    drawerPull.position.set(0, 0.02 * S, 0.028 * S);
    const travelPouch = makeMesh('pod_drawer_travel_bag', makeRoundedBox(0.28 * S, 0.085 * S, 0.22 * S, 0.028 * S, 2, 2.2), matFabric);
    travelPouch.position.set(-0.12 * S, -0.02 * S, -L.drawerD * 0.42);
    travelPouch.rotation.y = 0.14;
    drawerOff.add(drawerBox, drawerFront, drawerPull, travelPouch);

    // ---- 7. Rear Service Panel, Louvers & Power Conduit (BACK 3/4 Polish) ----
    const rearPanel = markNamedPart(makeMesh('pod_rear_service_panel', makeRecessedPanel(L.podW * 0.58, 0.56 * S, 0.044 * S, 0.036 * S, 0.022 * S, 0.008 * S, { face: '-z' }), matTrim));
    rearPanel.position.set(-0.08 * S, cabinBotY + 0.48 * S, backZ - 0.006 * S);
    animGroup.add(rearPanel);

    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(`pod_rear_louver_${i + 1}`, makeRoundedBox(L.podW * 0.44, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.5), matMetal);
        louver.position.set(-0.08 * S, cabinBotY + 0.34 * S + i * 0.095 * S, backZ - 0.012 * S);
        louver.rotation.x = 0.28;
        animGroup.add(louver);
    }

    const conduitBox = makeMesh('pod_rear_conduit_box', makeRoundedBox(0.16 * S, 0.22 * S, 0.07 * S, 0.014 * S, 2, 2.4), matTrim);
    conduitBox.position.set(L.podW * 0.34, cabinBotY + 0.32 * S, backZ - 0.024 * S);
    const conduitPipe = makeMesh('pod_rear_conduit_pipe', makeTaperedTube([
        [L.podW * 0.34, L.footH + 0.06 * S, backZ - 0.03 * S],
        [L.podW * 0.34, cabinBotY + 0.22 * S, backZ - 0.03 * S],
        [L.podW * 0.34, cabinTopY - 0.10 * S, backZ - 0.03 * S],
        [L.podW * 0.30, L.podH - 0.05 * S, backZ + 0.04 * S]
    ], 0.022 * S, 12, 8), matMetal);
    animGroup.add(conduitBox, conduitPipe);

    // ---- 8. Optional Side Access Ladder (+X Wall, opposite -X door hinge) ----
    if (hasLadder) {
        const ladX = L.podW * 0.5 + 0.075 * S;
        const ladZFront = frontZ - 0.36 * S;
        const ladZBack = frontZ - 0.72 * S;
        makeStrutBetween('pod_ladder_rail_f', [ladX, 0.02 * S, ladZFront], [ladX, L.podH + 0.14 * S, ladZFront], 0.018 * S, matMetal, { parent: animGroup, embed: 0.01 * S });
        makeStrutBetween('pod_ladder_rail_b', [ladX, 0.02 * S, ladZBack], [ladX, L.podH + 0.14 * S, ladZBack], 0.018 * S, matMetal, { parent: animGroup, embed: 0.01 * S });
        makeStrutBetween('pod_ladder_grab_top', [ladX, L.podH + 0.14 * S, ladZFront], [ladX, L.podH + 0.14 * S, ladZBack], 0.018 * S, matMetal, { parent: animGroup, embed: 0.01 * S });

        for (let r = 0; r < 4; r++) {
            const ry = 0.26 * S + r * 0.32 * S;
            const rung = makeMesh(`pod_ladder_rung_${r + 1}`, makeRoundedBox(0.038 * S, 0.026 * S, 0.34 * S, 0.008 * S, 1, 2.5), matTrim);
            rung.position.set(ladX, ry, (ladZFront + ladZBack) * 0.5);
            animGroup.add(rung);
        }
        for (const bz of [ladZFront, ladZBack]) {
            for (const by of [0.36 * S, L.podH - 0.14 * S]) {
                makeStrutBetween(`pod_ladder_bracket_${bz > 0 ? 'f' : 'b'}_${by > 0.6 * S ? 't' : 'b'}`, [L.podW * 0.5 - 0.02 * S, by, bz], [ladX, by, bz], 0.014 * S, matTrim, { parent: animGroup, embed: 0.015 * S });
            }
        }
    }

    // ---- 9. Optional Rooftop HVAC Air-Purifier & Status Beacon ----
    if (hasHvac) {
        const hvacH = 0.14 * S;
        const hvac = markNamedPart(makeMesh('pod_roof_hvac', bakeConvexEdgeHighlight(makeRoundedBox(L.podW * 0.54, hvacH, 0.62 * S, 0.028 * S, 2, 2.4)), matTrim));
        hvac.position.set(-0.06 * S, L.podH + hvacH * 0.5 - 0.012 * S, -0.34 * S);
        const hvacVent = makeMesh('pod_roof_hvac_vent', makeRecessedPanel(L.podW * 0.38, 0.036 * S, 0.42 * S, 0.026 * S, 0.018 * S, 0.006 * S, { upAxis: '+y' }), matMetal);
        hvacVent.position.set(-0.06 * S, L.podH + hvacH - 0.018 * S, -0.34 * S);
        const rBeacon = 0.038 * S;
        const beaconBase = makeMesh('pod_roof_beacon_base', makeLatheProfile([[0, 0], [rBeacon * 1.2, 0], [rBeacon, 0.032 * S], [0, 0.032 * S]], 12), matMetal);
        beaconBase.position.set(L.podW * 0.34, L.podH - 0.008 * S, frontZ - 0.24 * S);
        const beaconDome = makeMesh('pod_roof_beacon_dome', new THREE.SphereGeometry(rBeacon * 0.85, 10, 8), matGlow, false);
        beaconDome.position.set(L.podW * 0.34, L.podH + 0.034 * S, frontZ - 0.24 * S);
        animGroup.add(hvac, hvacVent, beaconBase, beaconDome);
    }

    // ---- 10. Sockets & Analytical Colliders ----
    addSocket('seat_point', animGroup, [0, L.mattressTopY, 0.12 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('interior_socket', animGroup, [0, L.mattressTopY, -0.34 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.podH, 0.24 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', drawerOff, [0.14 * S, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([floorDeck, backWall, roofCanopy, plinthBack], { name: 'col_pod_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(doorOff, { name: 'col_pod_door', type: 'box', parentNode: doorOff, layer: 'mechanism' });
    addAutoCollider(drawerOff, { name: 'col_pod_drawer', type: 'box', parentNode: drawerOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}