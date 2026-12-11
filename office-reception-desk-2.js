// Asset: office_reception_desk | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Sculpted lobby reception counter with fluted front facade, backlit toe-kick, recessed rear storage, sliding drawer, outward-swinging service door, and 512px reception terminal.
export const meta = {
    id: 'office_reception_desk',
    name: 'Office Reception Desk',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['reception_counter', 'workstation_desk', 'openable_drawer', 'surface_placement'],
    sceneTags: ['reception', 'desk', 'counter', 'office', 'lobby', 'workstation', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nordic_oak_brass', options: ['nordic_oak_brass', 'obsidian_tech', 'ivory_marble'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 2.10, min: 1.70, max: 2.50, step: 0.20 },
        hasTerminalAndBell: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Nordic Oak Lobby', values: { colorway: 'nordic_oak_brass', accentColor: '', widthSpan: 2.10, hasTerminalAndBell: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Marble Desk', values: { colorway: 'ivory_marble', accentColor: '', widthSpan: 1.70, hasTerminalAndBell: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Executive Tech Counter', values: { colorway: 'obsidian_tech', accentColor: '', widthSpan: 2.50, hasTerminalAndBell: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'After-Hours Lobby', values: { colorway: 'obsidian_tech', accentColor: '#00E5FF', widthSpan: 2.10, hasTerminalAndBell: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Minimal Ivory Reception', values: { colorway: 'ivory_marble', accentColor: '#FF9E2C', widthSpan: 2.30, hasTerminalAndBell: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['office_visitor_sofa', 'office_ergonomic_chair', 'office_lobby_kiosk', 'office_potted_planter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nordic_oak_brass', 'obsidian_tech', 'ivory_marble'], 'nordic_oak_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.70, 2.50, 2.10);
    const hasTerminalAndBell = options.hasTerminalAndBell !== undefined ? Boolean(options.hasTerminalAndBell) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasTerminalAndBell, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });
    const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.50);

    const PALETTES = {
        nordic_oak_brass: {
            shell: '#2E343E', wood: '#B98A58', counter: '#EDE6DA', metal: '#D4A24C',
            darkMetal: '#262B33', pad: '#3F5D52', foliage: '#4E9A51', glow: '#FF9E2C', plaqueBg: '#1E232B'
        },
        obsidian_tech: {
            shell: '#353C48', wood: '#6E4726', counter: '#252A33', metal: '#B8C4D0',
            darkMetal: '#1B1F26', pad: '#8E323D', foliage: '#3B8C5A', glow: '#00E5FF', plaqueBg: '#161A22'
        },
        ivory_marble: {
            shell: '#E8E2D6', wood: '#8B5E3C', counter: '#D5CBBF', metal: '#D6B064',
            darkMetal: '#3A414A', pad: '#2A4870', foliage: '#56A846', glow: '#FFD166', plaqueBg: '#2A2F38'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.nordic_oak_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const deskW = widthSpan * S;
    const deskD = 0.84 * S;
    const plinthH = 0.08 * S;
    const workH = 0.75 * S;
    const topThick = 0.045 * S;
    const frontWallH = 0.94 * S;
    const frontWallD = 0.16 * S;
    const frontWallZ = deskD * 0.5 - 0.10 * S;
    const counterH = 1.06 * S;
    const counterThick = 0.044 * S;
    const counterD = 0.30 * S;
    const counterZ = deskD * 0.5 - 0.13 * S;
    const pedW = 0.44 * S;
    const pedH = workH - topThick - plinthH + 0.014 * S;
    const pedD = 0.52 * S;
    const pedX = deskW * 0.5 - pedW * 0.5 - 0.06 * S;
    const pedY = plinthH + pedH * 0.5 - 0.008 * S;
    const rearFaceZ = -deskD * 0.5 + 0.04 * S;
    const pedZ = rearFaceZ + pedD * 0.5;
    const drawerW = pedW - 0.07 * S;
    const drawerH = 0.145 * S;
    const drawerD = pedD - 0.08 * S;
    const drawerY = workH - topThick - drawerH * 0.5 - 0.032 * S;
    const cabDoorW = pedW - 0.056 * S;
    const cabDoorH = pedH - 0.056 * S;

    const L = strictLayout({
        S, deskW, deskD, plinthH, workH, topThick,
        frontWallH, frontWallD, frontWallZ,
        counterH, counterThick, counterD, counterZ,
        pedW, pedH, pedD, pedX, pedY, pedZ, rearFaceZ,
        drawerW, drawerH, drawerD, drawerY, drawerStroke: 0.28 * S,
        cabDoorW, cabDoorH,
        bayW: deskW - 0.24 * S, bayH: 0.72 * S, bayD: 0.046 * S,
        plaqueW: Math.min(0.66 * S, deskW * 0.33), plaqueH: 0.20 * S, plaqueD: 0.020 * S
    });

    const matShell = makeMat('mat_reception_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.50, metalness: 0.06, weathering: roleProfile.weatheringPreset
    });
    const matWood = makeMat('mat_reception_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matCounter = makeMat('mat_reception_counter', 'stone_mineral', {
        color: pal.counter, roughness: 0.38, metalness: 0.04
    });
    const matMetal = makeMat('mat_reception_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_reception_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matPad = makeMat('mat_reception_pad', 'secondary_trim', {
        color: pal.pad, roughness: 0.84, metalness: 0.02, microKind: 'leather'
    });
    const matFoliage = makeMat('mat_reception_foliage', 'cloth_accent', {
        color: pal.foliage, roughness: 0.76, metalness: 0.02
    });
    const matGlass = makeMat('mat_reception_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_reception_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_reception_plaque_ui', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = pal.metal;
        ctx.beginPath();
        ctx.moveTo(64, h * 0.32);
        ctx.lineTo(94, h * 0.50);
        ctx.lineTo(64, h * 0.68);
        ctx.lineTo(34, h * 0.50);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#F4F6F9';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('RECEPTION', 120, h * 0.42, w - 150);
        ctx.fillStyle = glowHex;
        ctx.font = '600 22px sans-serif';
        ctx.fillText('VISITOR CHECK-IN  •  LOBBY', 122, h * 0.68, w - 150);
    }, {
        width: 512, height: 192, roughness: 0.26, metalness: 0.22, transparent: false,
        dayEmissive: '#141820', dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.42, nightUseAccent: true
    });

    const matScreenDecal = makeCanvasDecal('mat_reception_screen_ui', (ctx, w, h) => {
        ctx.fillStyle = '#111824';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1C2638';
        ctx.fillRect(0, 0, w, 40);
        ctx.fillStyle = glowHex;
        ctx.fillRect(18, 12, 16, 16);
        ctx.fillStyle = '#E6EEF8';
        ctx.font = 'bold 18px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('LOBBY VISITOR DESK v2.4', 44, 21, w - 64);
        for (let i = 0; i < 4; i++) {
            const ry = 56 + i * 44;
            ctx.fillStyle = i === 0 ? '#24344D' : '#182232';
            ctx.fillRect(18, ry, w * 0.58, 34);
            ctx.fillStyle = i === 0 ? glowHex : '#56A846';
            ctx.fillRect(26, ry + 9, 12, 16);
            ctx.fillStyle = '#D6E0EC';
            ctx.font = '600 15px sans-serif';
            ctx.fillText(`GUEST PASS #0${i + 1}  •  CHECKED IN`, 48, ry + 18, w * 0.50);
        }
        ctx.fillStyle = '#182232';
        ctx.fillRect(w * 0.64, 56, w * 0.32, 166);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 4;
        ctx.strokeRect(w * 0.64 + 12, 74, w * 0.32 - 24, 92);
        ctx.fillStyle = '#F0F5FA';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('10:42', w * 0.80, 122, w * 0.28);
        ctx.fillStyle = '#8FA4BE';
        ctx.font = '600 14px sans-serif';
        ctx.fillText('FLOOR 01 ACTIVE', w * 0.80, 194, w * 0.28);
    }, {
        width: 512, height: 256, roughness: 0.14, metalness: 0.08, transparent: false,
        dayEmissive: '#385878', dayEmissiveIntensity: 0.35,
        nightEmissive: '#4A88B8', nightEmissiveIntensity: 1.05
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nordic_oak_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_reception_shell) matByName.mat_reception_shell.color.set(p.shell);
        if (matByName.mat_reception_wood) matByName.mat_reception_wood.color.set(p.wood);
        if (matByName.mat_reception_counter) matByName.mat_reception_counter.color.set(p.counter);
        if (matByName.mat_reception_metal) matByName.mat_reception_metal.color.set(p.metal);
        if (matByName.mat_reception_dark_metal) matByName.mat_reception_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_reception_pad) matByName.mat_reception_pad.color.set(p.pad);
        if (matByName.mat_reception_foliage) matByName.mat_reception_foliage.color.set(p.foliage);
        if (matByName.mat_reception_glow) {
            matByName.mat_reception_glow.color.set(g);
            setDayEmissive(matByName.mat_reception_glow, g, 0.22);
            setNightEmissive(matByName.mat_reception_glow, g, 1.45);
        }
    });

    // ---- 1. Continuous Plinth Base & Under-Glow Strip ----
    const plinthFront = markNamedPart(makeMesh('desk_plinth_front', makeRoundedBox(L.deskW - 0.10 * S, L.plinthH, 0.24 * S, 0.010 * S, 2, smooth), matDarkMetal));
    plinthFront.position.set(0, L.plinthH * 0.5, L.frontWallZ - 0.04 * S);
    animGroup.add(plinthFront);

    const toeLedStrip = makeMesh('desk_plinth_led', makeRoundedBox(L.deskW - 0.22 * S, 0.016 * S, 0.020 * S, 0.005 * S, 1, 2.5), matGlow, false);
    toeLedStrip.position.set(0, L.plinthH - 0.014 * S, L.frontWallZ + L.frontWallD * 0.5 - 0.018 * S);
    animGroup.add(toeLedStrip);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pedPlinth = makeMesh(`desk_plinth_ped_${tag}`, makeRoundedBox(L.pedW - 0.04 * S, L.plinthH, L.pedD - 0.04 * S, 0.008 * S, 1, smooth), matDarkMetal);
        pedPlinth.position.set(sgn * L.pedX, L.plinthH * 0.5, L.pedZ);
        animGroup.add(pedPlinth);
    }

    // ---- 2. Primary Reception Hull, Side Wings & Fluted Front Facade ----
    const frontHull = markNamedPart(makeMesh('desk_front_hull', makeRoundedBox(L.deskW, L.frontWallH, L.frontWallD, 0.022 * S, 2, smooth), matShell));
    frontHull.position.set(0, L.plinthH + L.frontWallH * 0.5 - 0.010 * S, L.frontWallZ);
    animGroup.add(frontHull);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wingWall = markNamedPart(makeMesh(`desk_side_wing_${tag}`, makeRoundedBox(0.068 * S, L.workH - L.plinthH + 0.014 * S, L.deskD - 0.06 * S, 0.016 * S, 2, smooth), matShell));
        wingWall.position.set(sgn * (L.deskW * 0.5 - 0.034 * S), L.plinthH + (L.workH - L.plinthH) * 0.5 - 0.006 * S, -0.01 * S);
        const wingTrim = makeMesh(`desk_wing_trim_${tag}`, makeRoundedBox(0.016 * S, L.frontWallH - 0.14 * S, 0.024 * S, 0.005 * S, 1, 2.5), matMetal);
        wingTrim.position.set(sgn * (L.deskW * 0.5 - 0.004 * S), L.plinthH + L.frontWallH * 0.5, L.frontWallZ + 0.01 * S);
        animGroup.add(wingWall, wingTrim);
    }

    const bayZ = L.frontWallZ + L.frontWallD * 0.5 + 0.012 * S;
    const bayY = L.plinthH + L.frontWallH * 0.5 - 0.01 * S;
    const frontBay = markNamedPart(makeMesh('desk_front_recess_bay', makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.032 * S, 0.024 * S, 0.007 * S, { face: '+z' }), matShell));
    frontBay.position.set(0, bayY, bayZ);
    animGroup.add(frontBay);

    const slatCount = 11;
    const slatSpan = L.bayW - 0.12 * S;
    const slatW = (slatSpan / slatCount) * 0.54;
    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(slatW, L.bayH - 0.074 * S, 0.030 * S, 0.007 * S, 2, 2.4));
    let centerSlatMesh = null;
    for (let i = 0; i < slatCount; i++) {
        const u = slatCount > 1 ? i / (slatCount - 1) - 0.5 : 0;
        const slat = makeMesh(`desk_front_slat_${i}`, slatGeo, matWood);
        slat.position.set(u * slatSpan, bayY, bayZ + 0.014 * S);
        animGroup.add(slat);
        if (i === Math.floor(slatCount / 2)) centerSlatMesh = slat;
    }
    slatGeo.dispose();

    for (const sgnY of [-1, 1]) {
        const bar = makeMesh(`desk_front_brass_bar_${sgnY > 0 ? 'top' : 'bot'}`, bakeConvexEdgeHighlight(makeRoundedBox(L.bayW - 0.02 * S, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.6)), matMetal);
        bar.position.set(0, bayY + sgnY * (L.bayH * 0.5 + 0.016 * S), L.frontWallZ + L.frontWallD * 0.5 + 0.012 * S);
        animGroup.add(bar);
    }

    // ---- 3. Front Reception Plaque (Strict mountOnBounds + mountSurfaceDecal) ----
    const plaqueFrame = markNamedPart(makeMesh('desk_front_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, L.plaqueD, 0.008 * S, 2, 2.5)), matMetal));
    mountOnBounds(plaqueFrame, centerSlatMesh || frontBay, '+z', 0.002 * S, [0, 0.09 * S, 0], animGroup);
    mountSurfaceDecal('desk_front_plaque_decal', plaqueFrame, matPlaqueDecal, [L.plaqueW * 0.90, L.plaqueH * 0.84], { face: '+z', surfaceOffset: 0.0045 });

    const pinGeo = makeLatheProfile([[0, 0], [0.007 * S, 0], [0.007 * S, 0.014 * S], [0, 0.014 * S]], 8);
    for (const px of [-1, 1]) {
        for (const py of [-1, 1]) {
            const pin = makeMesh(`desk_plaque_pin_${px > 0 ? 'l' : 'r'}_${py > 0 ? 't' : 'b'}`, pinGeo, matMetal);
            pin.rotation.x = Math.PI * 0.5;
            pin.position.set(px * (L.plaqueW * 0.44), py * (L.plaqueH * 0.36), L.plaqueD * 0.5 - 0.002 * S);
            plaqueFrame.add(pin);
        }
    }
    pinGeo.dispose();

    // ---- 4. Upper Transaction Counter & Ergonomic Staff Worktop ----
    const counterTop = markNamedPart(makeMesh('desk_transaction_counter', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW + 0.04 * S, L.counterThick, L.counterD, 0.016 * S, 2, smooth)), matCounter));
    counterTop.position.set(0, L.counterH - L.counterThick * 0.5, L.counterZ);
    animGroup.add(counterTop);

    const riserGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.018 * S, 0.064 * S], [0, 0.064 * S]], 10);
    for (const sgn of [-1, 1]) {
        const riser = makeMesh(`desk_counter_riser_${sgn > 0 ? 'l' : 'r'}`, riserGeo, matMetal);
        riser.position.set(sgn * (L.deskW * 0.38), L.plinthH + L.frontWallH - 0.024 * S, L.frontWallZ);
        animGroup.add(riser);
    }
    riserGeo.dispose();

    const counterGlowBar = makeMesh('desk_counter_under_led', makeRoundedBox(L.deskW - 0.16 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5), matGlow, false);
    counterGlowBar.position.set(0, L.counterH - L.counterThick - 0.008 * S, L.frontWallZ + L.frontWallD * 0.5 + 0.022 * S);
    animGroup.add(counterGlowBar);

    const worktopD = L.deskD - L.frontWallD * 0.65;
    const worktopZ = -L.deskD * 0.5 + worktopD * 0.5 + 0.03 * S;
    const worktop = markNamedPart(makeMesh('desk_staff_worktop', makeRoundedBox(L.deskW - 0.10 * S, L.topThick, worktopD, 0.014 * S, 2, smooth), matWood));
    worktop.position.set(0, L.workH - L.topThick * 0.5, worktopZ);
    animGroup.add(worktop);

    const leatherPad = makeMesh('desk_staff_leather_pad', makeRoundedBox(0.68 * S, 0.008 * S, 0.34 * S, 0.004 * S, 1, 2.5), matPad);
    leatherPad.position.set(0, L.workH + 0.004 * S, worktopZ - 0.06 * S);
    animGroup.add(leatherPad);

    const grommetGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.010 * S], [0.022 * S, 0.010 * S], [0.022 * S, 0.004 * S], [0, 0.004 * S]], 12);
    for (const sgn of [-1, 1]) {
        const grommet = makeMesh(`desk_cable_grommet_${sgn > 0 ? 'l' : 'r'}`, grommetGeo, matDarkMetal);
        grommet.position.set(sgn * (L.deskW * 0.24), L.workH - 0.002 * S, worktopZ + worktopD * 0.32);
        animGroup.add(grommet);
    }
    grommetGeo.dispose();

    // ---- 5. Rear Staff Side (-Z): Cable Management, Sliding Drawer & Outward Service Door ----
    const modestyW = L.deskW - L.pedW * 2 - 0.16 * S;
    const modestyPanel = markNamedPart(makeMesh('desk_rear_modesty_panel', makeRecessedPanel(modestyW, 0.32 * S, 0.036 * S, 0.026 * S, 0.016 * S, 0.006 * S, { face: '-z' }), matShell));
    modestyPanel.position.set(0, L.workH - L.topThick - 0.16 * S, L.frontWallZ - L.frontWallD * 0.5 - 0.014 * S);
    const cableTray = markNamedPart(makeMesh('desk_rear_cable_tray', makeRecessedPanel(modestyW * 0.78, 0.08 * S, 0.10 * S, 0.012 * S, 0.062 * S, 0.005 * S, { upAxis: '+y' }), matDarkMetal));
    cableTray.position.set(0, L.workH - L.topThick - 0.08 * S, L.frontWallZ - L.frontWallD * 0.5 - 0.075 * S);
    animGroup.add(modestyPanel, cableTray);

    // Left Pedestal (+X) with Recessed Upper Bay + Articulated Prismatic Sliding Drawer
    const pedLeftShell = markNamedPart(makeMesh('desk_pedestal_l', makeRecessedPanel(L.pedW, L.pedH, L.pedD, 0.030 * S, L.pedD * 0.78, 0.008 * S, { face: '-z' }), matShell));
    pedLeftShell.position.set(L.pedX, L.pedY, L.pedZ);
    animGroup.add(pedLeftShell);

    const lowerFileFront = makeMesh('desk_pedestal_l_lower_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.pedH - L.drawerH - 0.088 * S, 0.022 * S, 0.007 * S, 2, 2.5)), matWood);
    lowerFileFront.position.set(L.pedX, L.plinthH + (L.pedH - L.drawerH - 0.088 * S) * 0.5 + 0.020 * S, L.rearFaceZ - 0.008 * S);
    const lowerFilePull = makeMesh('desk_pedestal_l_lower_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5)), matMetal);
    lowerFilePull.position.set(L.pedX, lowerFileFront.position.y + 0.06 * S, L.rearFaceZ - 0.026 * S);
    animGroup.add(lowerFileFront, lowerFilePull);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [L.pedX, L.drawerY, L.rearFaceZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('desk_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerFront = makeMesh('desk_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.010 * S, 0.022 * S, 0.007 * S, 2, 2.5)), matWood);
    drawerFront.position.set(0, 0, -0.008 * S);
    const drawerPull = makeMesh('desk_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5)), matMetal);
    drawerPull.position.set(0, 0, -0.026 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    // Right Pedestal (-X) with Recessed Interior Shelf & Outward-Swinging Service Door (-Y rotation around inner hinge)
    const pedRightShell = markNamedPart(makeMesh('desk_cabinet_r', makeRecessedPanel(L.pedW, L.pedH, L.pedD, 0.030 * S, L.pedD * 0.78, 0.008 * S, { face: '-z' }), matShell));
    pedRightShell.position.set(-L.pedX, L.pedY, L.pedZ);
    const cabShelf = makeMesh('desk_cabinet_r_shelf', makeRoundedBox(L.pedW - 0.072 * S, 0.014 * S, L.pedD - 0.12 * S, 0.004 * S, 1, 2.4), matGlass);
    cabShelf.position.set(-L.pedX, L.pedY, L.pedZ + 0.02 * S);
    animGroup.add(pedRightShell, cabShelf);

    const doorPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-L.pedX + L.cabDoorW * 0.5, L.pedY, L.rearFaceZ], {
        role: 'cabinet_door', kind: 'rigid_pivot', axes: ['y'],
        limitsDeg: { y: [-110, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_r_open_offset', { rot: [0, -openAmount * 1.15, 0] });
    const doorLeaf = markNamedPart(makeMesh('desk_cabinet_door_r', bakeConvexEdgeHighlight(makeRoundedBox(L.cabDoorW, L.cabDoorH, 0.022 * S, 0.007 * S, 2, 2.5)), matWood));
    doorLeaf.position.set(-L.cabDoorW * 0.5, 0, -0.011 * S);
    const doorPull = makeMesh('desk_cabinet_door_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.14 * S, 0.022 * S, 0.005 * S, 1, 2.5)), matMetal);
    doorPull.position.set(-L.cabDoorW + 0.048 * S, 0.05 * S, -0.028 * S);
    doorOff.add(doorLeaf, doorPull);

    // ---- 6. Conditional Structure: Receptionist Terminal, Service Bell, Brochure Stand & Mini Planter ----
    if (hasTerminalAndBell) {
        const monX = 0.04 * S;
        const monZ = worktopZ + 0.12 * S;
        const monBase = makeMesh('desk_monitor_base', makeRoundedBox(0.18 * S, 0.014 * S, 0.14 * S, 0.006 * S, 2, 2.5), matMetal);
        monBase.position.set(monX, L.workH + 0.007 * S, monZ);
        animGroup.add(monBase);
        makeStrutBetween('desk_monitor_neck', [monX, L.workH + 0.010 * S, monZ + 0.02 * S], [monX, L.workH + 0.24 * S, monZ + 0.04 * S], 0.014 * S, matMetal, { parent: animGroup });

        const monBezel = markNamedPart(makeMesh('desk_monitor_bezel', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.26 * S, 0.024 * S, 0.008 * S, 2, 2.5)), matDarkMetal));
        monBezel.position.set(monX, L.workH + 0.25 * S, monZ + 0.02 * S);
        monBezel.rotation.x = 0.10;
        animGroup.add(monBezel);
        mountSurfaceDecal('desk_monitor_screen', monBezel, matScreenDecal, [0.42 * S, 0.22 * S], { face: '-z', surfaceOffset: 0.0045 });

        const keyboard = makeMesh('desk_keyboard', makeRoundedBox(0.32 * S, 0.014 * S, 0.11 * S, 0.005 * S, 1, 2.5), matDarkMetal);
        keyboard.position.set(-0.02 * S, L.workH + 0.014 * S, worktopZ - 0.08 * S);
        const mouse = makeMesh('desk_mouse', makeRoundedBox(0.056 * S, 0.020 * S, 0.092 * S, 0.014 * S, 2, 2.3), matDarkMetal);
        mouse.position.set(0.20 * S, L.workH + 0.016 * S, worktopZ - 0.08 * S);
        animGroup.add(keyboard, mouse);

        // Brushed Brass Reception Call Bell on Right Transaction Counter
        const bellX = -L.deskW * 0.34;
        const bellZ = L.counterZ + 0.02 * S;
        const bellBaseGeo = makeLatheProfile([[0, 0], [0.054 * S, 0], [0.052 * S, 0.012 * S], [0, 0.012 * S]], 14);
        const bellDomeGeo = makeLatheProfile([[0, 0.010 * S], [0.048 * S, 0.010 * S], [0.046 * S, 0.026 * S], [0.032 * S, 0.046 * S], [0.012 * S, 0.054 * S], [0, 0.055 * S]], 14);
        const bellBtnGeo = makeLatheProfile([[0, 0.050 * S], [0.012 * S, 0.050 * S], [0.012 * S, 0.068 * S], [0, 0.070 * S]], 10);
        const bellBase = makeMesh('desk_service_bell_base', bellBaseGeo, matDarkMetal);
        const bellDome = markNamedPart(makeMesh('desk_service_bell_dome', bellDomeGeo, matMetal));
        const bellBtn = makeMesh('desk_service_bell_btn', bellBtnGeo, matMetal);
        bellBase.position.set(bellX, L.counterH, bellZ);
        bellDome.position.set(bellX, L.counterH, bellZ);
        bellBtn.position.set(bellX, L.counterH, bellZ);
        animGroup.add(bellBase, bellDome, bellBtn);
        bellBaseGeo.dispose(); bellDomeGeo.dispose(); bellBtnGeo.dispose();

        // Asymmetric Visitor Brochure Stand + Tilted Leaflets on Left Transaction Counter
        const broX = L.deskW * 0.28;
        const broZ = L.counterZ + 0.01 * S;
        const broBase = makeMesh('desk_brochure_base', makeRoundedBox(0.16 * S, 0.018 * S, 0.10 * S, 0.005 * S, 1, 2.5), matDarkMetal);
        broBase.position.set(broX, L.counterH + 0.009 * S, broZ);
        const broBack = makeMesh('desk_brochure_back', makeRoundedBox(0.14 * S, 0.18 * S, 0.012 * S, 0.004 * S, 1, 2.5), matGlass);
        broBack.position.set(broX, L.counterH + 0.095 * S, broZ - 0.022 * S);
        broBack.rotation.x = -0.22;
        const leafletA = makeMesh('desk_brochure_card_a', makeRoundedBox(0.10 * S, 0.15 * S, 0.008 * S, 0.003 * S, 1, 2.5), matCounter);
        leafletA.position.set(broX - 0.014 * S, L.counterH + 0.088 * S, broZ - 0.006 * S);
        leafletA.rotation.set(-0.22, 0.04 * (rand() - 0.5), 0.05);
        const leafletB = makeMesh('desk_brochure_card_b', makeRoundedBox(0.09 * S, 0.13 * S, 0.008 * S, 0.003 * S, 1, 2.5), matPad);
        leafletB.position.set(broX + 0.022 * S, L.counterH + 0.078 * S, broZ + 0.008 * S);
        leafletB.rotation.set(-0.22, 0.04 * (rand() - 0.5), -0.06);
        animGroup.add(broBase, broBack, leafletA, leafletB);

        // Mini Ceramic Lobby Succulent Planter on Far-Left Transaction Counter
        const potX = L.deskW * 0.42;
        const potZ = L.counterZ;
        const potGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.054 * S, 0.095 * S], [0.046 * S, 0.102 * S], [0, 0.092 * S]], 12);
        const pot = markNamedPart(makeMesh('desk_mini_planter_pot', potGeo, matCounter));
        pot.position.set(potX, L.counterH, potZ);
        animGroup.add(pot);
        potGeo.dispose();

        const leafGeo = makeRoundedBox(0.024 * S, 0.068 * S, 0.012 * S, 0.006 * S, 1, 2.3);
        for (let k = 0; k < 5; k++) {
            const ang = (k / 5) * Math.PI * 2 + 0.3;
            const leaf = makeMesh(`desk_planter_leaf_${k}`, leafGeo, matFoliage);
            leaf.position.set(potX + Math.cos(ang) * 0.016 * S, L.counterH + 0.114 * S, potZ + Math.sin(ang) * 0.016 * S);
            leaf.rotation.set(Math.sin(ang) * 0.48, -ang, -Math.cos(ang) * 0.48);
            animGroup.add(leaf);
        }
        leafGeo.dispose();
    }

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.workH, worktopZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.counterH, L.counterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, L.drawerD * 0.42], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [-L.pedX, L.pedY + 0.015 * S, L.pedZ + 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([frontHull, worktop, pedLeftShell, pedRightShell], { name: 'col_reception_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(counterTop, { name: 'col_reception_counter', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}