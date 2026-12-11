// Asset: capsule_hotel_sleeping_pod | Pack: interior | OpenPoly3D V1.0 Recipe
// Ergonomic capsule hotel sleeping pod with articulated privacy door, recessed sleeping cabin,
// sliding under-pod luggage drawer, smart bedside console, and optional stacked upper bunk.

export const meta = {
    id: 'capsule_hotel_sleeping_pod',
    name: 'Capsule Hotel Sleeping Pod',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['sleeping_pod', 'openable_door', 'openable_drawer', 'surface_placement'],
    sceneTags: ['capsule_hotel', 'sleeping_pod', 'bed', 'furniture', 'interior', 'modern', 'tokyo', 'vinyl_chibi'],
    region: ['japan'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tokyo_alabaster', options: ['tokyo_alabaster', 'midnight_cyber', 'warm_hinoki'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        podDepth: { type: 'number', group: 'proportion', default: 2.10, min: 1.90, max: 2.30, step: 0.10 },
        hasUpperBunk: { type: 'boolean', group: 'structure', default: false },
        openAmount: { type: 'number', group: 'state', default: 0.75, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Tokyo Alabaster Pod',
            values: { colorway: 'tokyo_alabaster', accentColor: '', podDepth: 2.10, hasUpperBunk: false, openAmount: 0.75, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Hinoki Solo',
            values: { colorway: 'warm_hinoki', accentColor: '', podDepth: 1.90, hasUpperBunk: false, openAmount: 0.25, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Double-Deck Capsule Stack',
            values: { colorway: 'tokyo_alabaster', accentColor: '', podDepth: 2.20, hasUpperBunk: true, openAmount: 0.75, nightMode: false, scale: 1.05 }
        },
        night_or_state: {
            label: 'Midnight Cyber Night',
            values: { colorway: 'midnight_cyber', accentColor: '#00E5FF', podDepth: 2.10, hasUpperBunk: true, openAmount: 0.50, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Extended Hinoki Open',
            values: { colorway: 'warm_hinoki', accentColor: '#FF9E2C', podDepth: 2.30, hasUpperBunk: false, openAmount: 1.0, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'capsule_hotel_locker_bank',
        'minimalist_hotel_reception_kiosk',
        'japanese_vending_machine_compact',
        'smart_bedside_charging_caddy'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tokyo_alabaster', 'midnight_cyber', 'warm_hinoki'], 'tokyo_alabaster');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const podDepth = clamp(options.podDepth, 1.90, 2.30, 2.10);
    const hasUpperBunk = options.hasUpperBunk !== undefined ? Boolean(options.hasUpperBunk) : false;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.75);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, podDepth, hasUpperBunk, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        tokyo_alabaster: {
            shell: '#F0F3F7', trim: '#3B424D', metal: '#B8C4D0', rubber: '#2B3038',
            mattress: '#39577E', duvet: '#4B6E9B', pillow: '#FFF6E5', headboard: '#D5DCE5',
            glass: '#8FD3F4', glow: '#00E5FF', badgeBg: '#252C37'
        },
        midnight_cyber: {
            shell: '#353B46', trim: '#22262E', metal: '#8894A4', rubber: '#1C2026',
            mattress: '#46324A', duvet: '#8C354C', pillow: '#D4DCE6', headboard: '#2B303B',
            glass: '#6DB9DF', glow: '#FF3B6B', badgeBg: '#181C24'
        },
        warm_hinoki: {
            shell: '#EFE7DA', trim: '#A87646', metal: '#D4A24C', rubber: '#3A342E',
            mattress: '#4E7562', duvet: '#648E78', pillow: '#FAF2E1', headboard: '#D8C5A8',
            glass: '#9AD4EC', glow: '#FF9E2C', badgeBg: '#4A3522'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.tokyo_alabaster;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.45,
        podW: 1.24 * S,
        podH: 1.16 * S,
        podD: podDepth * S,
        wallT: 0.08 * S,
        baseH: 0.28 * S,
        footH: 0.04 * S,
        innerW: (1.24 - 0.16) * S,
        innerH: (1.16 - 0.16) * S,
        innerD: (podDepth - 0.08) * S,
        mattressH: 0.13 * S,
        mattressTopY: (0.28 + 0.08 + 0.13) * S,
        drawerW: 0.92 * S,
        drawerH: 0.17 * S,
        drawerD: 0.62 * S,
        drawerStroke: 0.40 * S,
        doorThick: 0.036 * S,
        maxDoorRad: (102 * Math.PI) / 180,
        tierCount: hasUpperBunk ? 2 : 1,
        totalH: (0.28 + (hasUpperBunk ? 2.32 : 1.16)) * S
    });

    const matShell = makeMat('mat_pod_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.38, metalness: 0.04, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_pod_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.68, metalness: 0.05, microKind: colorway === 'warm_hinoki' ? 'wood' : 'rubber'
    });
    const matMetal = makeMat('mat_pod_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_pod_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matMattress = makeMat('mat_pod_mattress', 'cloth_accent', {
        color: pal.mattress, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matDuvet = makeMat('mat_pod_duvet', 'cloth_accent', {
        color: pal.duvet, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matPillow = makeMat('mat_pod_pillow', 'cloth_accent', {
        color: pal.pillow, roughness: 0.80, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matHeadboard = makeMat('mat_pod_headboard', 'secondary_trim', {
        color: pal.headboard, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_pod_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matLed = makeMat('mat_pod_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const makeBadgeDecal = (codeLabel) => makeCanvasDecal(`decal_pod_badge_${codeLabel}`, (ctx, w, h) => {
        ctx.fillStyle = pal.badgeBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('POD', w * 0.5, h * 0.32, w * 0.82);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 92px monospace';
        ctx.fillText(codeLabel, w * 0.5, h * 0.68, w * 0.82);
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const matControlDecal = makeCanvasDecal('decal_bedside_console', (ctx, w, h) => {
        ctx.fillStyle = '#141922';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2E3A4D';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 56px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('22:30', 22, 62, w - 44);
        ctx.fillStyle = '#C8D6E5';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('21°C  QUIET', 24, 118, w - 48);
        ctx.fillStyle = '#273244';
        ctx.fillRect(24, 152, w - 48, 22);
        ctx.fillStyle = glowHex;
        ctx.fillRect(24, 152, (w - 48) * 0.68, 22);
        ctx.fillStyle = '#8FA4BC';
        ctx.font = '20px sans-serif';
        ctx.fillText('LIGHT   FAN   ALARM', 24, 212, w - 48);
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });

    const matScreenDecal = makeCanvasDecal('decal_wall_monitor', (ctx, w, h) => {
        const grad = ctx.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, '#101A2C');
        grad.addColorStop(1, '#1E2D45');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 5;
        ctx.beginPath();
        for (let i = 0; i <= 16; i++) {
            const x = 18 + (i / 16) * (w - 36);
            const y = h * 0.56 + Math.sin(i * 0.85) * 24;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.fillStyle = '#E8F1FA';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('AMBIENT SLEEP', w * 0.5, 52, w * 0.85);
        ctx.fillStyle = '#8DA8C4';
        ctx.font = '20px monospace';
        ctx.fillText('TOKYO CAPSULE OS', w * 0.5, h - 34, w * 0.85);
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.14,
        dayEmissive: '#3A6B9C', dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const matBadge01 = makeBadgeDecal('01');
    const matBadge02 = hasUpperBunk ? makeBadgeDecal('02') : null;

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tokyo_alabaster;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pod_shell) matByName.mat_pod_shell.color.set(p.shell);
        if (matByName.mat_pod_trim) matByName.mat_pod_trim.color.set(p.trim);
        if (matByName.mat_pod_metal) matByName.mat_pod_metal.color.set(p.metal);
        if (matByName.mat_pod_rubber) matByName.mat_pod_rubber.color.set(p.rubber);
        if (matByName.mat_pod_mattress) matByName.mat_pod_mattress.color.set(p.mattress);
        if (matByName.mat_pod_duvet) matByName.mat_pod_duvet.color.set(p.duvet);
        if (matByName.mat_pod_pillow) matByName.mat_pod_pillow.color.set(p.pillow);
        if (matByName.mat_pod_headboard) matByName.mat_pod_headboard.color.set(p.headboard);
        if (matByName.mat_pod_glass) matByName.mat_pod_glass.color.set(p.glass);
        if (matByName.mat_pod_led) {
            matByName.mat_pod_led.color.set(g);
            setDayEmissive(matByName.mat_pod_led, g, 0.35);
            setNightEmissive(matByName.mat_pod_led, g, 1.65);
        }
        if (matByName.decal_bedside_console) {
            setDayEmissive(matByName.decal_bedside_console, g, 0.22);
            setNightEmissive(matByName.decal_bedside_console, g, 1.05);
        }
        if (matByName.decal_wall_monitor) {
            setDayEmissive(matByName.decal_wall_monitor, '#3A6B9C', 0.20);
            setNightEmissive(matByName.decal_wall_monitor, g, 0.85);
        }
    });

    // 1. Base Plinth + Feet + Under-Pod Sliding Luggage Drawer
    const plinthH = L.baseH - L.footH;
    const plinthBody = markNamedPart(makeMesh(
        'pod_base_plinth',
        makeRecessedPanel(L.podW - 0.04 * S, plinthH, L.podD - 0.04 * S, 0.12 * S, 0.72 * S, 0.012 * S, { upAxis: '+z' }),
        matTrim
    ));
    plinthBody.position.set(0, L.footH + plinthH * 0.5, 0);
    animGroup.add(plinthBody);

    const footGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.048 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`pod_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            foot.position.set(sx * (L.podW * 0.5 - 0.14 * S), 0, sz * (L.podD * 0.5 - 0.16 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const drawerY = L.footH + plinthH * 0.5;
    const drawerSlideRatio = openAmount * 0.65;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_luggage_pivot', animGroup, [0, drawerY, L.podD * 0.5 - 0.05 * S], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] },
        defaultOpenRatio: drawerSlideRatio
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_luggage_offset', { pos: [0, 0, drawerSlideRatio * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'pod_luggage_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.024 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }),
        matShell
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFace = makeMesh(
        'pod_luggage_drawer_face',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.03 * S, L.drawerH + 0.016 * S, 0.028 * S, 0.009 * S, 2, L.smooth)),
        matShell
    );
    drawerFace.position.set(0, 0, 0.010 * S);
    const drawerHandle = makeMesh(
        'pod_luggage_drawer_handle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.024 * S, 0.026 * S, 0.007 * S, 1, 2.5)),
        matMetal
    );
    drawerHandle.position.set(0, 0.018 * S, 0.030 * S);
    drawerOff.add(drawerBox, drawerFace, drawerHandle);

    // 2. Pod Tier Builder (Lower Tier + Optional Upper Bunk)
    const knobGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.018 * S], [0.012 * S, 0.022 * S], [0, 0.022 * S]], 10);
    const ventDiscGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.105 * S, 0.018 * S], [0.08 * S, 0.022 * S], [0, 0.022 * S]], 14);
    const hingeGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.065 * S], [0, 0.065 * S]], 8);

    const buildPodTier = (tierIdx) => {
        const prefix = tierIdx === 0 ? 'pod_low' : 'pod_up';
        const baseY = L.baseH + tierIdx * L.podH;
        const centerY = baseY + L.podH * 0.5;
        const cavityFloorY = baseY + L.wallT;
        const cavityCeilY = baseY + L.podH - L.wallT;

        // Main hollow sleeping cabin shell (open to +Z)
        const shell = markNamedPart(makeMesh(
            `${prefix}_shell`,
            makeRecessedPanel(L.podW, L.podH, L.podD, L.wallT, L.innerD, 0.030 * S, { upAxis: '+z' }),
            matShell
        ));
        shell.position.set(0, centerY, 0);
        animGroup.add(shell);

        // Exterior structural rib bands for molded capsule silhouette
        for (const [ri, rz] of [-L.podD * 0.28, L.podD * 0.24].entries()) {
            const ribTop = makeMesh(`${prefix}_rib_top_${ri}`, makeRoundedBox(L.podW + 0.024 * S, 0.028 * S, 0.065 * S, 0.010 * S, 2, 2.5), matTrim);
            ribTop.position.set(0, baseY + L.podH - 0.006 * S, rz);
            animGroup.add(ribTop);
            for (const sgn of [-1, 1]) {
                const ribSide = makeMesh(`${prefix}_rib_side_${ri}_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.026 * S, L.podH - 0.08 * S, 0.065 * S, 0.009 * S, 2, 2.5), matTrim);
                ribSide.position.set(sgn * (L.podW * 0.5 + 0.005 * S), centerY, rz);
                animGroup.add(ribSide);
            }
        }

        // Front rounded aperture trim bezel (4 pieces around open +Z portal)
        const fz = L.podD * 0.5 + 0.004 * S;
        const bezelTop = makeMesh(`${prefix}_bezel_top`, makeRoundedBox(L.podW + 0.012 * S, 0.056 * S, 0.032 * S, 0.012 * S, 2, 2.5), matTrim);
        bezelTop.position.set(0, baseY + L.podH - 0.032 * S, fz);
        const bezelBot = makeMesh(`${prefix}_bezel_bot`, makeRoundedBox(L.podW + 0.012 * S, 0.056 * S, 0.032 * S, 0.012 * S, 2, 2.5), matTrim);
        bezelBot.position.set(0, baseY + 0.032 * S, fz);
        animGroup.add(bezelTop, bezelBot);
        for (const sgn of [-1, 1]) {
            const bezelSide = makeMesh(`${prefix}_bezel_side_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.056 * S, L.podH - 0.08 * S, 0.032 * S, 0.012 * S, 2, 2.5), matTrim);
            bezelSide.position.set(sgn * (L.podW * 0.5 - 0.032 * S), centerY, fz);
            animGroup.add(bezelSide);
        }

        // Interior cozy mattress, duvet, turned hem, pillow, and padded headboard
        const matY = cavityFloorY + L.mattressH * 0.5 - 0.006 * S;
        const mattress = markNamedPart(makeMesh(
            `${prefix}_mattress`,
            makeRoundedBox(L.innerW - 0.03 * S, L.mattressH, L.innerD - 0.06 * S, 0.042 * S, 3, 2.2),
            matMattress
        ));
        mattress.position.set(0, matY, 0.02 * S);

        const duvetLen = L.innerD * 0.56;
        const duvet = makeMesh(
            `${prefix}_duvet`,
            makeRoundedBox(L.innerW - 0.05 * S, 0.062 * S, duvetLen, 0.028 * S, 3, 2.2),
            matDuvet
        );
        duvet.position.set(0, cavityFloorY + L.mattressH + 0.020 * S, L.podD * 0.5 - duvetLen * 0.5 - 0.07 * S);

        const duvetFold = makeMesh(
            `${prefix}_duvet_fold`,
            makeRoundedBox(L.innerW - 0.055 * S, 0.034 * S, 0.16 * S, 0.015 * S, 2, 2.25),
            matPillow
        );
        duvetFold.position.set(0, cavityFloorY + L.mattressH + 0.044 * S, L.podD * 0.5 - duvetLen - 0.01 * S);

        const pillow = markNamedPart(makeMesh(
            `${prefix}_pillow`,
            makeRoundedBox(0.58 * S, 0.13 * S, 0.30 * S, 0.058 * S, 3, 2.15),
            matPillow
        ));
        pillow.position.set(0, cavityFloorY + L.mattressH + 0.058 * S, -L.podD * 0.5 + L.wallT + 0.22 * S);
        pillow.rotation.x = 0.18;

        const headboard = makeMesh(
            `${prefix}_headboard`,
            makeRoundedBox(L.innerW - 0.06 * S, 0.52 * S, 0.045 * S, 0.020 * S, 2, 2.3),
            matHeadboard
        );
        headboard.position.set(0, cavityFloorY + L.mattressH + 0.26 * S, -L.podD * 0.5 + L.wallT + 0.020 * S);
        animGroup.add(mattress, duvet, duvetFold, pillow, headboard);

        // Interior left-wall (+X) smart bedside control console + dimmer knobs
        const consoleX = L.innerW * 0.5 - 0.018 * S;
        const consoleY = cavityFloorY + 0.44 * S;
        const consoleZ = -L.podD * 0.5 + 0.62 * S;
        const consoleBox = markNamedPart(makeMesh(
            `${prefix}_control_console`,
            makeRoundedBox(0.036 * S, 0.22 * S, 0.30 * S, 0.010 * S, 2, 2.5),
            matTrim
        ));
        consoleBox.position.set(consoleX, consoleY, consoleZ);
        animGroup.add(consoleBox);
        mountSurfaceDecal(`${prefix}_console_ui`, consoleBox, matControlDecal, [0.22 * S, 0.16 * S], {
            face: '-x', surfaceOffset: 0.004 * S, offsetUV: [0.02 * S, 0.01 * S]
        });

        for (const [ki, kz] of [-0.09 * S, -0.04 * S].entries()) {
            const knob = makeMesh(`${prefix}_dimmer_knob_${ki}`, knobGeo, matMetal);
            knob.rotation.z = Math.PI * 0.5;
            knob.position.set(consoleX - 0.016 * S, consoleY - 0.055 * S, consoleZ + kz);
            animGroup.add(knob);
        }

        // Interior right-wall (-X) entertainment tablet monitor
        const screenX = -L.innerW * 0.5 + 0.018 * S;
        const screenY = cavityFloorY + 0.52 * S;
        const screenZ = 0.16 * S;
        const wallMonitor = markNamedPart(makeMesh(
            `${prefix}_wall_monitor`,
            makeRoundedBox(0.032 * S, 0.28 * S, 0.44 * S, 0.010 * S, 2, 2.5),
            matTrim
        ));
        wallMonitor.position.set(screenX, screenY, screenZ);
        animGroup.add(wallMonitor);
        mountSurfaceDecal(`${prefix}_monitor_ui`, wallMonitor, matScreenDecal, [0.38 * S, 0.22 * S], {
            face: '+x', surfaceOffset: 0.004 * S
        });

        // Interior upper cove ambient LED light strips + ceiling vent disc
        for (const sgn of [-1, 1]) {
            const ledStrip = makeMesh(
                `${prefix}_cove_led_${sgn > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.026 * S, 0.022 * S, L.innerD - 0.28 * S, 0.008 * S, 1, 2.5),
                matLed,
                false
            );
            ledStrip.position.set(sgn * (L.innerW * 0.5 - 0.024 * S), cavityCeilY - 0.024 * S, 0);
            animGroup.add(ledStrip);
        }
        const ceilVent = makeMesh(`${prefix}_ceiling_vent`, ventDiscGeo, matMetal);
        ceilVent.rotation.x = Math.PI;
        ceilVent.position.set(0, cavityCeilY + 0.004 * S, -0.22 * S);
        animGroup.add(ceilVent);

        // Articulated Front Privacy Door (hinged on -X front-left jamb, swings outward toward +Z/-X via -Y)
        const doorW = L.innerW - 0.016 * S;
        const doorH = L.innerH - 0.016 * S;
        const doorPivotName = tierIdx === 0 ? 'door_l_pivot' : 'door_upper_pivot';
        const doorPivot = markNamedPart(mountPivotAtLocal(
            doorPivotName,
            animGroup,
            [-L.innerW * 0.5 + 0.008 * S, centerY, L.podD * 0.5 - 0.024 * S],
            {
                role: 'hinge_door',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['y'],
                limitsDeg: { y: [-102, 0] },
                defaultOpenRatio: openAmount
            }
        ));
        const doorOff = makeOffsetGroup(doorPivot, `${prefix}_door_offset`, { rot: [0, -openAmount * L.maxDoorRad, 0] });

        // Door frame with recessed frosted privacy window aperture
        const doorPanel = markNamedPart(makeMesh(
            `${prefix}_door_panel`,
            makeRecessedPanel(doorW, doorH, L.doorThick, 0.14 * S, 0.018 * S, 0.010 * S, { upAxis: '+z' }),
            matShell
        ));
        doorPanel.position.set(doorW * 0.5, 0, 0);
        doorOff.add(doorPanel);

        const doorGlass = makeMesh(
            `${prefix}_door_glass`,
            makeRoundedBox(doorW - 0.30 * S, doorH - 0.30 * S, 0.010 * S, 0.004 * S, 1, 2.5),
            matGlass,
            false
        );
        doorGlass.position.set(doorW * 0.5, 0, 0.002 * S);
        doorOff.add(doorGlass);

        // Brushed steel exterior & interior grab handles
        for (const sz of [-1, 1]) {
            const handle = makeMesh(
                `${prefix}_door_handle_${sz > 0 ? 'ext' : 'int'}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.22 * S, 0.028 * S, 0.008 * S, 1, 2.5)),
                matMetal
            );
            handle.position.set(doorW - 0.075 * S, -0.02 * S, sz * (L.doorThick * 0.5 + 0.016 * S));
            doorOff.add(handle);
        }

        // Hinge knuckles mounted on pivot axis
        for (const [hi, hy] of [-doorH * 0.32, doorH * 0.32].entries()) {
            const knuckle = makeMesh(`${prefix}_hinge_${hi}`, hingeGeo, matMetal);
            knuckle.position.set(0, hy - 0.032 * S, 0.010 * S);
            doorOff.add(knuckle);
        }

        // Exterior backlit pod number badge mounted cleanly on the upper-right door stile
        const badgeFrame = makeMesh(
            `${prefix}_badge_frame`,
            makeRoundedBox(0.15 * S, 0.15 * S, 0.014 * S, 0.005 * S, 1, 2.5),
            matTrim
        );
        mountOnBounds(badgeFrame, doorPanel, '+z', 0.002 * S, [doorW * 0.5 - 0.10 * S, doorH * 0.5 - 0.10 * S, 0], doorOff);
        mountSurfaceDecal(`${prefix}_badge_decal`, badgeFrame, tierIdx === 0 ? matBadge01 : matBadge02, [0.13 * S, 0.13 * S], {
            face: '+z', surfaceOffset: 0.004 * S
        });

        // Rear (-Z) HVAC service bay + ventilation louvers (4-view back_34 detail)
        const rearBay = markNamedPart(makeMesh(
            `${prefix}_rear_hvac_bay`,
            makeRecessedPanel(L.podW * 0.68, L.podH * 0.54, 0.06 * S, 0.045 * S, 0.038 * S, 0.010 * S, { upAxis: '-z' }),
            matTrim
        ));
        rearBay.position.set(0, centerY, -L.podD * 0.5 - 0.016 * S);
        animGroup.add(rearBay);

        for (let si = 0; si < 4; si++) {
            const sy = centerY - 0.15 * S + si * 0.10 * S;
            const slat = makeMesh(`${prefix}_rear_louver_${si}`, makeRoundedBox(L.podW * 0.52, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.5), matMetal);
            slat.position.set(0, sy, -L.podD * 0.5 - 0.020 * S);
            slat.rotation.x = 0.25;
            animGroup.add(slat);
        }

        const statusDot = makeMesh(`${prefix}_rear_status_led`, new THREE.SphereGeometry(0.014 * S, 8, 6), matLed, false);
        statusDot.position.set(L.podW * 0.28, centerY + 0.22 * S, -L.podD * 0.5 - 0.046 * S);
        animGroup.add(statusDot);
    };

    buildPodTier(0);
    if (hasUpperBunk) {
        buildPodTier(1);

        // Exterior brushed-steel access ladder on +X side (clear of -X hinged doors)
        const ladX = L.podW * 0.5 + 0.065 * S;
        const ladZFront = L.podD * 0.5 - 0.14 * S;
        const ladZBack = L.podD * 0.5 - 0.48 * S;
        const ladTopY = L.baseH + L.podH + 0.36 * S;
        const ladBotY = 0.02 * S;

        for (const [ri, lz] of [ladZFront, ladZBack].entries()) {
            makeStrutBetween(`pod_ladder_rail_${ri}`, [ladX, ladBotY, lz], [ladX, ladTopY, lz], 0.018 * S, matMetal, { parent: animGroup, embed: 0.012 * S });
            // Wall stand-off brackets anchoring ladder into pod shell
            for (const [bi, by] of [L.baseH + 0.20 * S, L.baseH + L.podH + 0.16 * S].entries()) {
                makeStrutBetween(`pod_ladder_bracket_${ri}_${bi}`, [L.podW * 0.5 - 0.02 * S, by, lz], [ladX, by, lz], 0.013 * S, matTrim, { parent: animGroup, embed: 0.012 * S });
            }
        }
        // Anti-slip ladder rungs
        for (let k = 0; k < 5; k++) {
            const ry = 0.28 * S + k * 0.30 * S;
            makeStrutBetween(`pod_ladder_rung_${k}`, [ladX, ry, ladZBack], [ladX, ry, ladZFront], 0.015 * S, matRubber, { parent: animGroup, embed: 0.010 * S });
        }
        // Rear vertical HVAC conduit pipe connecting lower & upper modules
        makeStrutBetween(
            'pod_rear_conduit_pipe',
            [-L.podW * 0.36, L.baseH + L.podH * 0.5, -L.podD * 0.5 - 0.036 * S],
            [-L.podW * 0.36, L.baseH + L.podH * 1.5, -L.podD * 0.5 - 0.036 * S],
            0.024 * S,
            matMetal,
            { parent: animGroup, embed: 0.015 * S }
        );
    }

    knobGeo.dispose();
    ventDiscGeo.dispose();
    hingeGeo.dispose();

    // 3. Rooftop Air-Filtration Unit & Raceway Rails (top_down polish)
    const roofY = L.totalH;
    const roofVent = markNamedPart(makeMesh(
        'pod_roof_air_unit',
        makeRecessedPanel(L.podW * 0.56, 0.075 * S, 0.58 * S, 0.055 * S, 0.042 * S, 0.012 * S, { upAxis: '+y' }),
        matTrim
    ));
    roofVent.position.set(0, roofY + 0.032 * S, -L.podD * 0.18);
    animGroup.add(roofVent);

    for (let vi = 0; vi < 4; vi++) {
        const vz = -L.podD * 0.18 - 0.16 * S + vi * 0.105 * S;
        const vBar = makeMesh(`pod_roof_vent_bar_${vi}`, makeRoundedBox(L.podW * 0.42, 0.016 * S, 0.026 * S, 0.005 * S, 1, 2.5), matMetal);
        vBar.position.set(0, roofY + 0.044 * S, vz);
        animGroup.add(vBar);
    }

    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`pod_roof_rail_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.034 * S, 0.026 * S, L.podD - 0.24 * S, 0.008 * S, 1, 2.5), matMetal);
        rail.position.set(sgn * (L.podW * 0.5 - 0.10 * S), roofY + 0.010 * S, 0);
        animGroup.add(rail);
    }

    // 4. Standard Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.mattressTopY, 0.12 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small']
    });
    addSocket('interior_socket', animGroup, [0, L.mattressTopY, -0.32 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'vfx_status']
    });
    addSocket('slot_1', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('top_stack', animGroup, [0, roofY + 0.072 * S, 0.24 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(animGroup, { name: 'col_pod_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_pod_drawer', type: 'box', parentNode: drawerOff, layer: 'prop' });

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