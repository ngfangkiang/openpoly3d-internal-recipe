// Asset: scifi_command_table | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Ergonomic sci-fi command table with recessed holo-bay, sliding console drawer, rear hinged service lid, and optional telemetry arch.
// Rig: hinge_mechanism (drawer_main_pivot prismatic_slide, lid_pivot hinged access, core_pivot holo-emitter).

export const meta = {
    id: 'scifi_command_table',
    name: 'Sci-Fi Command Table',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'surface_placement', 'holo_display'],
    sceneTags: ['scifi', 'table', 'command', 'workstation', 'office', 'futuristic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'cyber_obsidian', 'titanium_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.50, min: 1.20, max: 1.80, step: 0.15 },
        hasHoloArch: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Command Deck', values: { colorway: 'orbital_white', accentColor: '', widthSpan: 1.50, hasHoloArch: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Tactical Desk', values: { colorway: 'titanium_slate', accentColor: '', widthSpan: 1.20, hasHoloArch: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Deployed Console', values: { colorway: 'cyber_obsidian', accentColor: '', widthSpan: 1.80, hasHoloArch: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Ops Holo Active', values: { colorway: 'cyber_obsidian', accentColor: '#00E5FF', widthSpan: 1.50, hasHoloArch: true, openAmount: 0.6, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open-Top Briefing Table', values: { colorway: 'orbital_white', accentColor: '#FF9E2C', widthSpan: 1.65, hasHoloArch: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['scifi_ergonomic_chair', 'holo_status_terminal', 'orbital_storage_locker', 'cyber_desk_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'cyber_obsidian', 'titanium_slate'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.20, 1.80, 1.50);
    const hasHoloArch = options.hasHoloArch !== undefined ? Boolean(options.hasHoloArch) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasHoloArch, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { hull: '#DCE4EE', trim: '#2E3440', metal: '#8E9AA8', pad: '#384454', glass: '#8FD3F4', glow: '#00E5FF' },
        cyber_obsidian: { hull: '#2C323D', trim: '#191D24', metal: '#6E7A8A', pad: '#242A34', glass: '#6EC8F5', glow: '#FF3B6B' },
        titanium_slate: { hull: '#5A6472', trim: '#272D36', metal: '#B8C4D0', pad: '#333C48', glass: '#9CE0F8', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        deskW: widthSpan * S,
        deskH: 0.76 * S,
        deskD: 0.82 * S,
        topThick: 0.064 * S,
        chamfer: 0.095 * S,
        apronH: 0.125 * S,
        legOffsetX: widthSpan * 0.5 * S - 0.14 * S,
        skiLen: 0.72 * S,
        skiW: 0.092 * S,
        skiH: 0.044 * S,
        wellW: widthSpan * 0.44 * S,
        wellD: 0.42 * S,
        wellH: 0.032 * S,
        drawerW: Math.min(0.50 * S, widthSpan * 0.34 * S),
        drawerH: 0.096 * S,
        drawerD: 0.46 * S,
        drawerStroke: 0.30 * S,
        lidW: Math.min(0.46 * S, widthSpan * 0.30 * S),
        lidD: 0.18 * S,
        lidThick: 0.022 * S,
        lidHingeZ: -0.27 * S,
        archPostX: widthSpan * 0.37 * S,
        archPostZ: -0.355 * S,
        archH: 0.40 * S,
        rPort: 0.024 * S,
        rCore: 0.046 * S,
        rDock: 0.056 * S,
        smooth: clamp(roleProfile.smoothness, 2.25, 2.65, 2.50)
    });

    const matHull = makeMat('mat_table_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.06,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_table_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        microKind: 'carbon_weave', weathering: 'subtle'
    });
    const matMetal = makeMat('mat_table_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal', weathering: 'subtle'
    });
    const matPad = makeMat('mat_table_pad', 'cloth_accent', {
        color: pal.pad, roughness: 0.88, metalness: 0.02,
        microKind: 'rubber'
    });
    const matGlass = makeMat('mat_table_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.30, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_table_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matHoloDecal = makeCanvasDecal('mat_table_holo_ui', (ctx, w, h) => {
        ctx.fillStyle = '#0A131E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(0, 229, 255, 0.22)';
        ctx.lineWidth = 2;
        for (let i = 1; i < 8; i++) {
            const x = (w / 8) * i;
            ctx.beginPath(); ctx.moveTo(x, 16); ctx.lineTo(x, h - 16); ctx.stroke();
        }
        for (let j = 1; j < 6; j++) {
            const y = (h / 6) * j;
            ctx.beginPath(); ctx.moveTo(16, y); ctx.lineTo(w - 16, y); ctx.stroke();
        }
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 4;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, Math.min(w, h) * 0.28, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, Math.min(w, h) * 0.16, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 26px monospace';
        ctx.fillText('SECTOR 04 // TACTICAL', 30, 52, w - 60);
        ctx.font = '20px monospace';
        ctx.fillStyle = '#B8E8FF';
        ctx.fillText('LINK: NOMINAL  PWR: 98%', 30, h - 28, w - 60);
    }, {
        width: 512, height: 384, transparent: false, roughness: 0.18, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('mat_table_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1C222B';
        ctx.fillRect(10, 26, w - 20, h - 52);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 30, w - 28, h - 60);
        ctx.fillStyle = '#E8F2FC';
        ctx.font = 'bold 42px monospace';
        ctx.fillText('CMD-04', 44, h * 0.56, w - 88);
    }, {
        width: 256, height: 128, transparent: true, alphaTest: 0.25, roughness: 0.42, metalness: 0.10
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_table_hull) matByName.mat_table_hull.color.set(p.hull);
        if (matByName.mat_table_trim) matByName.mat_table_trim.color.set(p.trim);
        if (matByName.mat_table_metal) matByName.mat_table_metal.color.set(p.metal);
        if (matByName.mat_table_pad) matByName.mat_table_pad.color.set(p.pad);
        if (matByName.mat_table_glass) matByName.mat_table_glass.color.set(p.glass);
        if (matByName.mat_table_glow) {
            matByName.mat_table_glow.color.set(g);
            setDayEmissive(matByName.mat_table_glow, g, 0.35);
            setNightEmissive(matByName.mat_table_glow, g, 1.55);
        }
        if (matByName.mat_table_holo_ui) {
            setDayEmissive(matByName.mat_table_holo_ui, g, 0.28);
            setNightEmissive(matByName.mat_table_holo_ui, g, 1.25);
        }
    });

    // 1. Primary Chamfered Sci-Fi Tabletop Deck
    const hw = L.deskW * 0.5;
    const hd = L.deskD * 0.5;
    const ch = L.chamfer;
    const topPts = [
        [-hw + ch, -hd], [hw - ch, -hd],
        [hw, -hd + ch], [hw, hd - ch],
        [hw - ch, hd], [-hw + ch, hd],
        [-hw, hd - ch], [-hw, -hd + ch]
    ];
    const topGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(topPts, L.topThick, 0.014 * S, {
        axis: 'y', cornerRadius: 0.018 * S, cornerSegments: 2, bevelSegments: 2, smoothBevel: true
    }));
    const topMesh = markNamedPart(makeMesh('table_deck_top', topGeo, matHull));
    topMesh.position.set(0, L.deskH - L.topThick * 0.5, 0);
    animGroup.add(topMesh);

    // Side Accent Trim Rails & Corner Bumpers
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wingBezel = makeMesh(`table_wing_bezel_${tag}`, makeRoundedBox(L.deskW * 0.21, 0.014 * S, L.deskD * 0.64, 0.006 * S, 2, L.smooth), matTrim);
        wingBezel.position.set(sgn * (L.deskW * 0.35), L.deskH + 0.005 * S, 0.02 * S);
        animGroup.add(wingBezel);

        const edgeStrip = makeMesh(`table_edge_glow_${tag}`, makeRoundedBox(0.012 * S, 0.014 * S, L.deskD - ch * 2.3, 0.004 * S, 1, 2.4), matGlow, false);
        edgeStrip.position.set(sgn * (hw + 0.003 * S), L.deskH - L.topThick * 0.5, 0);
        animGroup.add(edgeStrip);

        for (const sz of [-1, 1]) {
            const bTag = `${tag}_${sz > 0 ? 'f' : 'b'}`;
            const bumper = makeMesh(`table_corner_bumper_${bTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.topThick + 0.016 * S, 0.072 * S, 0.014 * S, 2, 2.4)), matTrim);
            bumper.position.set(sgn * (hw - ch * 0.48), L.deskH - L.topThick * 0.5, sz * (hd - ch * 0.48));
            bumper.rotation.y = Math.PI * 0.25;
            animGroup.add(bumper);
        }
    }

    // 2. Recessed Central Holo-Bay, Screen, Glass Lens & Energy Core
    const wellMesh = markNamedPart(makeMesh('table_holo_well', makeRecessedPanel(
        L.wellW, L.wellH, L.wellD, 0.026 * S, 0.020 * S, 0.006 * S, { upAxis: '+y' }
    ), matTrim));
    wellMesh.position.set(0, L.deskH + 0.004 * S, 0.04 * S);
    animGroup.add(wellMesh);

    const screenBase = makeMesh('table_holo_screen_plate', makeRoundedBox(L.wellW - 0.064 * S, 0.008 * S, L.wellD - 0.064 * S, 0.003 * S, 1, 2.5), matTrim);
    screenBase.position.set(0, L.deskH + 0.003 * S, 0.04 * S);
    animGroup.add(screenBase);
    mountSurfaceDecal('table_holo_screen_ui', screenBase, matHoloDecal, [L.wellW - 0.072 * S, L.wellD - 0.072 * S], {
        face: '+y', surfaceOffset: 0.0035 * S, conformToSurface: false
    });

    const holoGlass = makeMesh('table_holo_glass', makeRoundedBox(L.wellW - 0.056 * S, 0.008 * S, L.wellD - 0.056 * S, 0.003 * S, 1, 2.5), matGlass, false);
    holoGlass.position.set(0, L.deskH + 0.018 * S, 0.04 * S);
    animGroup.add(holoGlass);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.deskH + 0.036 * S, 0.04 * S], {
        role: 'energy_core', kind: 'rigid_pivot', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.8 }
    }));
    const emitterRingGeo = makeLatheProfile([
        [0, 0], [L.rCore * 1.15, 0], [L.rCore * 1.25, 0.008 * S], [L.rCore * 0.95, 0.014 * S], [0, 0.014 * S]
    ], 12);
    const emitterBase = makeMesh('holo_emitter_ring', emitterRingGeo, matMetal);
    emitterBase.position.set(0, -0.020 * S, 0);
    const holoPrismGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.62, 0)));
    const holoPrism = makeMesh('holo_core_crystal', holoPrismGeo, matGlow, false);
    holoPrism.position.set(0, 0.022 * S, 0);
    holoPrism.userData.allowFloat = true;
    corePivot.add(emitterBase, holoPrism);
    emitterRingGeo.dispose();

    // Left Tactile Wrist Pad + Control Keys & Right Docking Ring
    const wristPad = makeMesh('table_tactile_pad', makeRoundedBox(L.deskW * 0.16, 0.010 * S, 0.34 * S, 0.005 * S, 1, 2.6), matPad);
    wristPad.position.set(-L.deskW * 0.35, L.deskH + 0.014 * S, 0.02 * S);
    animGroup.add(wristPad);
    for (let i = 0; i < 3; i++) {
        const keyBtn = makeMesh(`table_console_key_${i + 1}`, makeRoundedBox(0.036 * S, 0.010 * S, 0.048 * S, 0.003 * S, 1, 2.4), i === 0 ? matGlow : matMetal, i !== 0);
        keyBtn.position.set(-L.deskW * 0.35, L.deskH + 0.021 * S, (-0.09 + i * 0.075) * S);
        animGroup.add(keyBtn);
    }
    const dockGeo = makeLatheProfile([
        [0, 0], [L.rDock, 0], [L.rDock * 0.96, 0.012 * S], [L.rDock * 0.78, 0.012 * S], [0, 0.006 * S]
    ], 14);
    const dockRing = makeMesh('table_dock_pad', dockGeo, matMetal);
    dockRing.position.set(L.deskW * 0.35, L.deskH + 0.011 * S, 0.12 * S);
    animGroup.add(dockRing);
    dockGeo.dispose();

    // 3. Structural Under-Chassis, Front Apron, Rear Service Bay & Cable Channel
    const apronY = L.deskH - L.topThick - L.apronH * 0.5 + 0.008 * S;
    const frontHousing = markNamedPart(makeMesh('table_front_apron', makeRecessedPanel(
        L.deskW - 0.34 * S, L.apronH, 0.10 * S, 0.022 * S, 0.070 * S, 0.006 * S, { face: '+z' }
    ), matTrim));
    frontHousing.position.set(0, apronY, hd - 0.11 * S);

    const rearPanel = markNamedPart(makeMesh('table_rear_service_panel', makeRecessedPanel(
        L.deskW - 0.34 * S, L.apronH + 0.02 * S, 0.06 * S, 0.024 * S, 0.024 * S, 0.006 * S, { face: '-z' }
    ), matHull));
    rearPanel.position.set(0, apronY - 0.01 * S, -hd + 0.09 * S);

    const cableTray = makeMesh('table_rear_cable_tray', makeRecessedPanel(
        L.deskW * 0.56, 0.074 * S, 0.095 * S, 0.012 * S, 0.056 * S, 0.005 * S, { upAxis: '+y' }
    ), matMetal);
    cableTray.position.set(0, apronY - 0.078 * S, -hd + 0.16 * S);
    animGroup.add(frontHousing, rearPanel, cableTray);

    mountSurfaceDecal('table_rear_id_badge', rearPanel, matBadgeDecal, [0.18 * S, 0.08 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, offsetUV: [L.deskW * 0.22, 0]
    });

    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(`table_rear_louver_${i + 1}`, makeRoundedBox(0.24 * S, 0.012 * S, 0.020 * S, 0.003 * S, 1, 2.4), matTrim);
        louver.position.set(-L.deskW * 0.14, apronY + (-0.028 + i * 0.028) * S, -hd + 0.056 * S);
        louver.rotation.x = 0.28;
        animGroup.add(louver);
    }

    const portGeo = makeLatheProfile([
        [0, 0], [L.rPort, 0], [L.rPort * 0.85, 0.028 * S], [0, 0.028 * S]
    ], 10);
    for (const px of [-0.05 * S, 0.05 * S]) {
        const port = makeMesh(`table_rear_port_${px > 0 ? 'l' : 'r'}`, portGeo, matMetal);
        port.rotation.x = -Math.PI * 0.5;
        port.position.set(px + L.deskW * 0.04, apronY - 0.01 * S, -hd + 0.062 * S);
        animGroup.add(port);
    }
    portGeo.dispose();

    // 4. Sculpted Canted A-Frame Pedestal Legs & Floor Skis (Zero Orphaned Knee Legs)
    const legGroupL = makeGroup('table_pedestal_l');
    const legGroupR = makeGroup('table_pedestal_r');
    animGroup.add(legGroupL, legGroupR);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const host = sgn > 0 ? legGroupL : legGroupR;
        const lx = sgn * L.legOffsetX;

        const sideRail = makeMesh(`table_side_apron_${tag}`, makeRoundedBox(0.068 * S, L.apronH, L.deskD - 0.18 * S, 0.012 * S, 2, 2.5), matTrim);
        sideRail.position.set(lx, apronY, 0);
        host.add(sideRail);

        const skiFoot = markNamedPart(makeMesh(`table_ski_foot_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.skiW, L.skiH, L.skiLen, 0.014 * S, 2, 2.5)), matTrim));
        skiFoot.position.set(lx, L.skiH * 0.5, 0);
        host.add(skiFoot);

        for (const sz of [-1, 1]) {
            const cTag = `${tag}_${sz > 0 ? 'f' : 'b'}`;
            const pBot = [lx, L.skiH * 0.7, sz * (L.skiLen * 0.36)];
            const pTop = [lx - sgn * 0.03 * S, apronY, sz * (L.deskD * 0.28)];
            const colMesh = markNamedPart(makeStrutBetween(`table_leg_col_${cTag}`, pBot, pTop, [0.036 * S, 0.032 * S], matMetal, {
                parent: host, embed: 0.022 * S, radialSeg: 8
            }));
            colMesh.castShadow = true;
        }

        makeStrutBetween(`table_leg_brace_${tag}`, [lx, 0.24 * S, -L.skiLen * 0.30], [lx, 0.24 * S, L.skiLen * 0.30], 0.018 * S, matTrim, {
            parent: host, embed: 0.018 * S, radialSeg: 8
        });
    }

    const rearStretcher = markNamedPart(makeMesh('table_rear_stretcher', bakeConvexEdgeHighlight(makeRoundedBox(L.legOffsetX * 2.02, 0.056 * S, 0.064 * S, 0.012 * S, 2, 2.5)), matHull));
    rearStretcher.position.set(0, 0.24 * S, -L.skiLen * 0.32);
    animGroup.add(rearStretcher);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`table_rear_gusset_${tag}`,
            [sgn * (L.legOffsetX - 0.02 * S), 0.24 * S, -L.skiLen * 0.32],
            [sgn * (L.legOffsetX * 0.52), apronY - 0.02 * S, -L.deskD * 0.32],
            0.016 * S, matMetal, { parent: animGroup, embed: 0.018 * S, radialSeg: 8 }
        );
    }

    // 5. Front Sliding Console Drawer (prismatic_slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, apronY, hd - 0.065 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('table_drawer_box', makeRecessedPanel(
        L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }
    ), matTrim));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('table_drawer_fascia', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.014 * S, 0.028 * S, 0.008 * S, 2, 2.5)), matHull);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerHandle = makeMesh('table_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.018 * S, 0.026 * S, 0.005 * S, 1, 2.5)), matMetal);
    drawerHandle.position.set(0, -0.006 * S, 0.028 * S);
    const drawerGlow = makeMesh('table_drawer_led', makeRoundedBox(0.12 * S, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.4), matGlow, false);
    drawerGlow.position.set(0, 0.022 * S, 0.022 * S);
    drawerOff.add(drawerBox, drawerFront, drawerHandle, drawerGlow);

    // 6. Rear Hinged Service Lid & Recessed Diagnostic Bay (lid_pivot, Z <= baseCenter.z)
    const diagBay = makeMesh('table_rear_diag_bay', makeRecessedPanel(
        L.lidW - 0.024 * S, 0.026 * S, L.lidD - 0.024 * S, 0.016 * S, 0.018 * S, 0.004 * S, { upAxis: '+y' }
    ), matTrim);
    diagBay.position.set(0, L.deskH - 0.002 * S, L.lidHingeZ + L.lidD * 0.5);
    animGroup.add(diagBay);

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.deskH + 0.010 * S, L.lidHingeZ], {
        role: 'lid_hinge', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-70, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.05, 0, 0] });
    const lidMesh = markNamedPart(makeMesh('table_service_lid', bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidThick, L.lidD, 0.007 * S, 2, 2.5)), matHull));
    lidMesh.position.set(0, L.lidThick * 0.5, L.lidD * 0.5);
    const lidGlow = makeMesh('table_lid_status_bar', makeRoundedBox(L.lidW * 0.52, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.4), matGlow, false);
    lidGlow.position.set(0, L.lidThick + 0.003 * S, L.lidD - 0.024 * S);
    lidOff.add(lidMesh, lidGlow);

    // 7. Optional Rear Telemetry Holo-Arch (structure knob, clear of lid_pivot sweep arc)
    if (hasHoloArch) {
        const archTopY = L.deskH + L.archH;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * L.archPostX;
            const pylonBase = makeMesh(`table_arch_base_${tag}`, makeRoundedBox(0.072 * S, 0.036 * S, 0.082 * S, 0.010 * S, 2, 2.4), matTrim);
            pylonBase.position.set(px, L.deskH + 0.012 * S, L.archPostZ);
            animGroup.add(pylonBase);

            makeStrutBetween(`table_arch_pylon_${tag}`,
                [px, L.deskH + 0.02 * S, L.archPostZ],
                [px - sgn * 0.04 * S, archTopY, L.archPostZ + 0.03 * S],
                [0.024 * S, 0.020 * S], matMetal, { parent: animGroup, embed: 0.018 * S, radialSeg: 8 }
            );

            const sensorPod = makeMesh(`table_sensor_pod_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.064 * S, 0.056 * S, 0.014 * S, 2, 2.5)), matHull);
            sensorPod.position.set(px - sgn * 0.04 * S, archTopY, L.archPostZ + 0.03 * S);
            animGroup.add(sensorPod);
        }

        const archSpan = (L.archPostX - 0.04 * S) * 2.0;
        const archBeam = markNamedPart(makeMesh('table_arch_header', bakeConvexEdgeHighlight(makeRoundedBox(archSpan + 0.04 * S, 0.044 * S, 0.052 * S, 0.012 * S, 2, 2.5)), matTrim));
        archBeam.position.set(0, archTopY, L.archPostZ + 0.03 * S);

        const archGlow = makeMesh('table_arch_light_strip', makeRoundedBox(archSpan * 0.72, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.4), matGlow, false);
        archGlow.position.set(0, archTopY - 0.022 * S, L.archPostZ + 0.042 * S);

        const visorGlass = makeMesh('table_arch_hud_glass', makeRoundedBox(archSpan * 0.84, 0.16 * S, 0.008 * S, 0.003 * S, 1, 2.5), matGlass, false);
        visorGlass.position.set(0, archTopY - 0.105 * S, L.archPostZ + 0.036 * S);
        animGroup.add(archBeam, archGlow, visorGlass);
    }

    // 8. Standard Hardware Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.deskH, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', lidOff, [0, L.lidThick + 0.004 * S, L.lidD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.012 * S, -L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('cup_slot', animGroup, [L.deskW * 0.35, L.deskH + 0.022 * S, 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('monitor_slot', animGroup, [0, hasHoloArch ? L.deskH + L.archH + 0.022 * S : L.deskH + 0.012 * S, L.archPostZ + 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([topMesh, wellMesh], { name: 'col_table_deck', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(legGroupL, { name: 'col_table_leg_l', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(legGroupR, { name: 'col_table_leg_r', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}