// Asset: field_repair_kit | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Hard-shell stylized field repair kit with recessed badge, top pressure gauge, rear hinges & side tool holster.
// Zeroed core_pivot + pickup_center socket + analytical box collider.

export const meta = {
    id: 'field_repair_kit',
    name: 'Field Repair Kit',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.32, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'repair_consumable'],
    sceneTags: ['repair_kit', 'toolbox', 'pickup', 'powerup', 'scifi', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_amber', options: ['industrial_amber', 'tactical_olive', 'cyber_cyan', 'rescue_red'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        caseWidth: { type: 'number', group: 'proportion', default: 0.44, min: 0.36, max: 0.54, step: 0.02 },
        hasExternalTools: { type: 'boolean', group: 'structure', default: true },
        hasCornerBumpers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Standard Field Kit',
            values: { colorway: 'industrial_amber', accentColor: '', caseWidth: 0.44, hasExternalTools: true, hasCornerBumpers: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Patch Box',
            values: { colorway: 'tactical_olive', accentColor: '', caseWidth: 0.36, hasExternalTools: false, hasCornerBumpers: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Rescue Rig',
            values: { colorway: 'rescue_red', accentColor: '', caseWidth: 0.54, hasExternalTools: true, hasCornerBumpers: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Night Telemetry Kit',
            values: { colorway: 'cyber_cyan', accentColor: '#00E5FF', caseWidth: 0.46, hasExternalTools: true, hasCornerBumpers: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Armored Field Crate',
            values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', caseWidth: 0.42, hasExternalTools: false, hasCornerBumpers: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['med_stim_pack', 'shield_battery_cell', 'ammo_resupply_crate', 'nanite_weld_torch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        mountPivotAtLocal, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_amber', 'tactical_olive', 'cyber_cyan', 'rescue_red'], 'industrial_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const caseWidth = clamp(options.caseWidth, 0.36, 0.54, 0.44);
    const hasExternalTools = options.hasExternalTools !== undefined ? Boolean(options.hasExternalTools) : true;
    const hasCornerBumpers = options.hasCornerBumpers !== undefined ? Boolean(options.hasCornerBumpers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, caseWidth, hasExternalTools, hasCornerBumpers, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        industrial_amber: { body: '#E59A2B', trim: '#323842', metal: '#B8C4D0', brass: '#D4A24C', core: '#00E5FF', badgeBg: '#232830' },
        tactical_olive: { body: '#4A6B4C', trim: '#2A2F36', metal: '#9AA6B2', brass: '#C89B46', core: '#FF9E2C', badgeBg: '#1F2522' },
        cyber_cyan: { body: '#2E6FA8', trim: '#252B36', metal: '#C2D0DC', brass: '#D6A852', core: '#00E5FF', badgeBg: '#192230' },
        rescue_red: { body: '#C93B4B', trim: '#2E333B', metal: '#C0CBD6', brass: '#E0B24C', core: '#FF9E2C', badgeBg: '#2A1D20' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_amber;
    const coreHex = resolveHex(accentColor, pal.core);

    const caseW = caseWidth * S;
    const caseD = 0.27 * S;
    const footH = 0.016 * S;
    const lowerH = 0.175 * S;
    const gasketH = 0.024 * S;
    const lidH = 0.088 * S;
    const seamY = footH + lowerH;
    const caseH = seamY + gasketH * 0.5 + lidH;

    const L = strictLayout({
        S,
        caseW,
        caseD,
        footH,
        lowerH,
        gasketH,
        lidH,
        seamY,
        caseH,
        emblemW: caseW * 0.44,
        emblemH: lowerH * 0.62,
        emblemD: 0.022 * S,
        emblemRecess: 0.008 * S,
        latchX: caseW * 0.34,
        latchW: 0.044 * S,
        latchH: 0.072 * S,
        statusW: caseW * 0.26,
        statusH: 0.026 * S,
        statusY: seamY + gasketH * 0.5 + lidH * 0.50,
        statusZ: caseD * 0.5 + 0.008 * S,
        handleSpan: caseW * 0.46,
        handleRise: 0.068 * S,
        rHandle: 0.016 * S,
        rGauge: 0.036 * S,
        gaugeX: caseW * 0.31,
        gaugeZ: 0.015 * S,
        hingeX: caseW * 0.29,
        rHinge: 0.014 * S,
        rearVentW: caseW * 0.34,
        rearVentH: lidH * 0.58,
        rearVentD: 0.018 * S,
        rCanister: 0.028 * S,
        canisterLen: caseD * 0.64,
        rRivet: 0.0065 * S
    });

    const matBody = makeMat('mat_case_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.08, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_case_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_case_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_case_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_status_core', 'emissive_core', {
        color: coreHex, roughness: 0.16, metalness: 0.05,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.42,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.42,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matGlass = makeMat('mat_gauge_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });

    const matBadgeDecal = makeCanvasDecal('mat_repair_badge', (ctx, w, h) => {
        ctx.fillStyle = pal.badgeBg;
        ctx.fillRect(0, 0, w, h);

        ctx.fillStyle = '#E5A92B';
        const stripeW = 24;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + stripeW, h);
            ctx.lineTo(x + stripeW + 22, h - 28);
            ctx.lineTo(x + 22, h - 28);
            ctx.closePath();
            ctx.fill();
        }

        ctx.strokeStyle = '#E6EDF3';
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);

        const cx = w * 0.28;
        const cy = h * 0.45;
        ctx.strokeStyle = '#FFF6E5';
        ctx.fillStyle = '#FFF6E5';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(cx, cy, 44, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            ctx.save();
            ctx.translate(cx + Math.cos(a) * 48, cy + Math.sin(a) * 48);
            ctx.rotate(a);
            ctx.fillRect(-7, -9, 14, 18);
            ctx.restore();
        }

        ctx.fillStyle = '#E5A92B';
        ctx.fillRect(cx - 12, cy - 30, 24, 60);
        ctx.fillRect(cx - 30, cy - 12, 60, 24);

        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('REPAIR', w * 0.48, h * 0.36, w * 0.46);

        ctx.fillStyle = '#9FB3C8';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('KIT // MK-IV', w * 0.48, h * 0.60, w * 0.46);
    }, { width: 512, height: 256, roughness: 0.38, metalness: 0.05 });

    const matGaugeDial = makeCanvasDecal('mat_gauge_dial', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = '#182028';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#3BD671';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.78, Math.PI * 0.78, Math.PI * 1.82);
        ctx.stroke();

        ctx.strokeStyle = '#FF5A4E';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.78, Math.PI * 1.84, Math.PI * 2.22);
        ctx.stroke();

        ctx.strokeStyle = '#E6EDF3';
        ctx.lineWidth = 5;
        for (let i = 0; i <= 8; i++) {
            const a = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rad * 0.60, cy + Math.sin(a) * rad * 0.60);
            ctx.lineTo(cx + Math.cos(a) * rad * 0.72, cy + Math.sin(a) * rad * 0.72);
            ctx.stroke();
        }

        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(-0.65) * rad * 0.64, cy + Math.sin(-0.65) * rad * 0.64);
        ctx.stroke();

        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PSI', cx, cy + rad * 0.42, rad * 0.9);
    }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.05 });

    const matRearSpec = makeCanvasDecal('mat_rear_spec', (ctx, w, h) => {
        ctx.fillStyle = '#20262E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#8E99A8';
        ctx.lineWidth = 5;
        ctx.strokeRect(8, 8, w - 16, h - 16);

        ctx.fillStyle = '#E6EDF3';
        ctx.font = 'bold 24px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('UNIT: RK-042', 20, h * 0.32, w - 40);

        ctx.fillStyle = '#E5A92B';
        ctx.font = 'bold 18px monospace';
        ctx.fillText('24V NANO-WELD', 20, h * 0.62, w - 40);

        ctx.fillStyle = '#C0CBD6';
        for (let i = 0; i < 16; i++) {
            const bw = i % 3 === 0 ? 6 : 3;
            ctx.fillRect(20 + i * 12, h - 28, bw, 14);
        }
    }, { width: 256, height: 128, roughness: 0.44, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_amber;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_case_body) matByName.mat_case_body.color.set(p.body);
        if (matByName.mat_case_trim) matByName.mat_case_trim.color.set(p.trim);
        if (matByName.mat_case_metal) matByName.mat_case_metal.color.set(p.metal);
        if (matByName.mat_case_brass) matByName.mat_case_brass.color.set(p.brass);
        if (matByName.mat_status_core) {
            matByName.mat_status_core.color.set(cHex);
            setDayEmissive(matByName.mat_status_core, cHex, 0.42);
            setNightEmissive(matByName.mat_status_core, cHex, 1.45);
        }
    });

    // 1. Primary Hard-Shell Case (Lower Tub + Weather-Seal Gasket + Upper Lid + Molded Feet)
    const lowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW, L.lowerH, L.caseD, 0.022 * S, 2, 2.35, 1.03));
    const lowerMesh = markNamedPart(makeMesh('case_lower_body', lowerGeo, matBody));
    lowerMesh.position.set(0, L.footH + L.lowerH * 0.5, 0);
    animGroup.add(lowerMesh);
    lowerGeo.dispose();

    const gasketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.012 * S, L.gasketH, L.caseD + 0.012 * S, 0.010 * S, 2, 2.3));
    const gasketMesh = markNamedPart(makeMesh('case_seam_gasket', gasketGeo, matTrim));
    gasketMesh.position.set(0, L.seamY + L.gasketH * 0.25, 0);
    animGroup.add(gasketMesh);
    gasketGeo.dispose();

    const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW - 0.008 * S, L.lidH, L.caseD - 0.008 * S, 0.022 * S, 2, 2.35, 0.94));
    const lidMesh = markNamedPart(makeMesh('case_upper_lid', lidGeo, matBody));
    lidMesh.position.set(0, L.seamY + L.gasketH * 0.5 + L.lidH * 0.5, 0);
    animGroup.add(lidMesh);
    lidGeo.dispose();

    const footGeo = makeRoundedBox(0.056 * S, L.footH + 0.014 * S, 0.048 * S, 0.006 * S, 1, 2.2);
    const footCoords = [
        ['fl', 1, 1], ['fr', -1, 1], ['rl', 1, -1], ['rr', -1, -1]
    ];
    for (const [tag, sx, sz] of footCoords) {
        const foot = makeMesh(`case_foot_${tag}`, footGeo, matTrim);
        foot.position.set(sx * (L.caseW * 0.5 - 0.048 * S), (L.footH + 0.014 * S) * 0.5, sz * (L.caseD * 0.5 - 0.042 * S));
        animGroup.add(foot);
    }
    footGeo.dispose();

    // 2. Front Hero Emblem Bay + Recessed Decal + Compression Latches + Energy Status Core
    const frontPanelGeo = makeRecessedPanel(L.emblemW, L.emblemH, L.emblemD, 0.012 * S, L.emblemRecess, 0.004 * S, { upAxis: '+z' });
    const frontPanelMesh = markNamedPart(makeMesh('front_emblem_panel', frontPanelGeo, matTrim));
    frontPanelMesh.position.set(0, L.footH + L.lowerH * 0.48, L.caseD * 0.5 + L.emblemD * 0.5 - 0.006 * S);
    animGroup.add(frontPanelMesh);
    frontPanelGeo.dispose();

    mountSurfaceDecal('repair_badge_decal', frontPanelMesh, matBadgeDecal, [L.emblemW * 0.82, L.emblemH * 0.78], {
        face: '+z', insideRecess: true, recessDepth: L.emblemRecess, surfaceOffset: 0.0045, parent: animGroup
    });

    const latchBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.latchW, L.latchH, 0.022 * S, 0.006 * S, 1, 2.3));
    const latchClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.latchW * 0.68, L.latchH * 0.42, 0.016 * S, 0.004 * S, 1, 2.2));
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
        const latchBody = markNamedPart(makeMesh(`front_latch_${tag}`, latchBodyGeo, matMetal));
        latchBody.position.set(sx * L.latchX, L.seamY + 0.002 * S, L.caseD * 0.5 + 0.009 * S);
        animGroup.add(latchBody);

        const clasp = makeMesh(`front_latch_clasp_${tag}`, latchClaspGeo, matBrass);
        clasp.position.set(sx * L.latchX, L.seamY - L.latchH * 0.24, L.caseD * 0.5 + 0.020 * S);
        animGroup.add(clasp);
    }
    latchBodyGeo.dispose();
    latchClaspGeo.dispose();

    const statusBezelGeo = makeRecessedPanel(L.statusW + 0.016 * S, L.statusH + 0.014 * S, 0.016 * S, 0.006 * S, 0.006 * S, 0.003 * S, { upAxis: '+z' });
    const statusBezel = makeMesh('status_core_bezel', statusBezelGeo, matTrim);
    statusBezel.position.set(0, L.statusY, L.caseD * 0.5 - 0.002 * S);
    animGroup.add(statusBezel);
    statusBezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.statusY, L.statusZ], {
        role: 'energy_core', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [0, 0] }
    });
    const statusCoreGeo = makeRoundedBox(L.statusW * 0.90, L.statusH * 0.72, 0.010 * S, 0.003 * S, 1, 2.2);
    const statusCoreMesh = markNamedPart(makeMesh('status_core_bar', statusCoreGeo, matCore, false));
    corePivot.add(statusCoreMesh);
    statusCoreGeo.dispose();

    // 3. Top Carry Handle + Top Pressure Gauge (Clipped Circle Dial + Glass Lens)
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.handleRise * 0.85, 0.046 * S, 0.006 * S, 1, 2.3));
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
        const brk = makeMesh(`handle_bracket_${tag}`, bracketGeo, matMetal);
        brk.position.set(sx * L.handleSpan * 0.5, L.caseH + L.handleRise * 0.34, -0.012 * S);
        animGroup.add(brk);
    }
    bracketGeo.dispose();

    const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleSpan + 0.026 * S, L.rHandle * 1.6, L.rHandle * 1.8, 0.007 * S, 1, 2.4));
    const handleBar = markNamedPart(makeMesh('carry_handle_bar', handleBarGeo, matMetal));
    handleBar.position.set(0, L.caseH + L.handleRise * 0.76, -0.012 * S);
    animGroup.add(handleBar);
    handleBarGeo.dispose();

    const gripGeo = makeRoundedBox(L.handleSpan * 0.56, L.rHandle * 2.15, L.rHandle * 2.35, 0.009 * S, 2, 2.4);
    const gripMesh = markNamedPart(makeMesh('carry_handle_grip', gripGeo, matTrim));
    gripMesh.position.set(0, L.caseH + L.handleRise * 0.76, -0.012 * S);
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const gaugeBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.022 * S],
        [L.rGauge * 0.94, 0.026 * S], [L.rGauge * 0.86, 0.022 * S], [0, 0.022 * S]
    ], 16));
    const gaugeBezel = markNamedPart(makeMesh('top_gauge_bezel', gaugeBezelGeo, matBrass));
    gaugeBezel.position.set(L.gaugeX, L.caseH - 0.008 * S, L.gaugeZ);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    const gaugePlateGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 0.90, 0], [L.rGauge * 0.90, 0.006 * S], [0, 0.006 * S]
    ], 16);
    const gaugePlate = makeMesh('top_gauge_plate', gaugePlateGeo, matTrim);
    gaugePlate.position.set(L.gaugeX, L.caseH + 0.012 * S, L.gaugeZ);
    animGroup.add(gaugePlate);
    gaugePlateGeo.dispose();

    mountSurfaceDecal('top_gauge_dial_decal', gaugePlate, matGaugeDial, [L.rGauge * 1.62, L.rGauge * 1.62], {
        face: '+y', shape: 'circle', surfaceOffset: 0.003, parent: animGroup
    });

    const gaugeLensGeo = makeLatheProfile([
        [0, 0.005 * S], [L.rGauge * 0.88, 0.001 * S], [L.rGauge * 0.88, 0], [0, 0]
    ], 14);
    const gaugeLens = makeMesh('top_gauge_lens', gaugeLensGeo, matGlass, false);
    gaugeLens.position.set(L.gaugeX, L.caseH + 0.022 * S, L.gaugeZ);
    animGroup.add(gaugeLens);
    gaugeLensGeo.dispose();

    // 4. Back Face Detail (Twin Barrel Hinges + Upper Vent Louvre + Lower Serial Spec Plate)
    const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.068 * S, 0.018 * S, 0.004 * S, 1, 2.2));
    const hingePinGeo = makeLatheProfile([
        [0, -0.028 * S], [L.rHinge, -0.028 * S], [L.rHinge, 0.028 * S], [0, 0.028 * S]
    ], 10);
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
        const leaf = markNamedPart(makeMesh(`rear_hinge_leaf_${tag}`, hingeLeafGeo, matMetal));
        leaf.position.set(sx * L.hingeX, L.seamY + 0.002 * S, -L.caseD * 0.5 - 0.004 * S);
        animGroup.add(leaf);

        const pin = makeMesh(`rear_hinge_pin_${tag}`, hingePinGeo, matBrass);
        pin.rotation.z = Math.PI * 0.5;
        pin.position.set(sx * L.hingeX, L.seamY + 0.004 * S, -L.caseD * 0.5 - 0.014 * S);
        animGroup.add(pin);
    }
    hingeLeafGeo.dispose();
    hingePinGeo.dispose();

    const rearVentGeo = makeRecessedPanel(L.rearVentW, L.rearVentH, L.rearVentD, 0.010 * S, 0.007 * S, 0.003 * S, { upAxis: '-z' });
    const rearVent = markNamedPart(makeMesh('rear_vent_panel', rearVentGeo, matTrim));
    rearVent.position.set(0, L.seamY + L.gasketH * 0.5 + L.lidH * 0.50, -L.caseD * 0.5 - L.rearVentD * 0.5 + 0.005 * S);
    animGroup.add(rearVent);
    rearVentGeo.dispose();

    mountSurfaceDecal('rear_spec_decal', lowerMesh, matRearSpec, [L.caseW * 0.36, L.lowerH * 0.44], {
        face: '-z', surfaceOffset: 0.0045, offsetUV: [0, -0.008 * S], parent: animGroup
    });

    // 5. Optional Heavy Corner Bumpers & Top Skid Rails (Structure Knob #1)
    if (hasCornerBumpers) {
        const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.lowerH * 0.96, 0.052 * S, 0.012 * S, 2, 2.3));
        const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
        for (const [tag, sx, sz] of footCoords) {
            const bmp = markNamedPart(makeMesh(`corner_bumper_${tag}`, bumperGeo, matTrim));
            bmp.position.set(sx * (L.caseW * 0.5 - 0.014 * S), L.footH + L.lowerH * 0.50, sz * (L.caseD * 0.5 - 0.014 * S));
            animGroup.add(bmp);

            const riv = makeMesh(`bumper_rivet_${tag}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.caseW * 0.5 + 0.009 * S), L.footH + L.lowerH * 0.72, sz * (L.caseD * 0.5 - 0.014 * S));
            animGroup.add(riv);
        }
        bumperGeo.dispose();
        rivetGeo.dispose();

        const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.016 * S, L.caseD * 0.62, 0.005 * S, 1, 2.2));
        for (const [tag, sx] of [['l', -1], ['r', 1]]) {
            const skid = makeMesh(`top_skid_rail_${tag}`, skidGeo, matTrim);
            skid.position.set(sx * (L.caseW * 0.39), L.caseH + 0.004 * S, -0.008 * S);
            animGroup.add(skid);
        }
        skidGeo.dispose();
    }

    // 6. Optional External Quick-Draw Side Tools: +X Spanner Wrench & -X Nano-Weld Canister (Structure Knob #2)
    if (hasExternalTools) {
        const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.028 * S, 0.022 * S, 0.004 * S, 1, 2.2));
        for (const [tag, sz] of [['f', 1], ['r', -1]]) {
            const clip = makeMesh(`wrench_clip_${tag}`, clipGeo, matTrim);
            clip.position.set(L.caseW * 0.5 + 0.008 * S, L.footH + L.lowerH * 0.54, sz * L.caseD * 0.22);
            animGroup.add(clip);
        }
        clipGeo.dispose();

        const wrenchShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.022 * S, L.caseD * 0.56, 0.004 * S, 1, 2.2));
        const wrenchShaft = markNamedPart(makeMesh('side_wrench_shaft', wrenchShaftGeo, matMetal));
        wrenchShaft.position.set(L.caseW * 0.5 + 0.022 * S, L.footH + L.lowerH * 0.54, 0);
        animGroup.add(wrenchShaft);
        wrenchShaftGeo.dispose();

        const jawPts = [
            [-0.022 * S, -0.020 * S], [0.006 * S, -0.024 * S], [0.026 * S, -0.016 * S],
            [0.026 * S, -0.008 * S], [0.004 * S, -0.008 * S], [0.004 * S, 0.008 * S],
            [0.026 * S, 0.008 * S], [0.026 * S, 0.016 * S], [0.006 * S, 0.024 * S],
            [-0.022 * S, 0.020 * S]
        ];
        const jawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(jawPts, 0.014 * S, 0.0025 * S, { axis: 'x', bevelSegments: 1 }));
        for (const [tag, sz] of [['f', 1], ['r', -1]]) {
            const jaw = makeMesh(`side_wrench_jaw_${tag}`, jawGeo, matMetal);
            jaw.position.set(L.caseW * 0.5 + 0.022 * S, L.footH + L.lowerH * 0.54, sz * L.caseD * 0.30);
            if (sz < 0) jaw.rotation.y = Math.PI;
            animGroup.add(jaw);
        }
        jawGeo.dispose();

        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.020 * S, 0.005 * S, 1, 2.2));
        for (const [tag, sz] of [['f', 1], ['r', -1]]) {
            const clampMesh = makeMesh(`canister_clamp_${tag}`, clampGeo, matTrim);
            clampMesh.position.set(-L.caseW * 0.5 - 0.016 * S, L.footH + L.lowerH * 0.54, sz * L.canisterLen * 0.28);
            animGroup.add(clampMesh);
        }
        clampGeo.dispose();

        const halfCan = L.canisterLen * 0.5;
        const canGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -halfCan], [L.rCanister * 0.78, -halfCan], [L.rCanister, -halfCan + 0.014 * S],
            [L.rCanister, halfCan - 0.014 * S], [L.rCanister * 0.78, halfCan], [0, halfCan]
        ], 14));
        const canister = markNamedPart(makeMesh('side_weld_canister', canGeo, matMetal));
        canister.rotation.x = Math.PI * 0.5;
        canister.position.set(-L.caseW * 0.5 - L.rCanister - 0.008 * S, L.footH + L.lowerH * 0.54, 0);
        animGroup.add(canister);
        canGeo.dispose();

        const valveGeo = makeLatheProfile([
            [0, 0], [L.rCanister * 0.48, 0], [L.rCanister * 0.48, 0.018 * S],
            [L.rCanister * 0.28, 0.026 * S], [0, 0.026 * S]
        ], 10);
        const valve = makeMesh('side_canister_valve', valveGeo, matBrass);
        valve.rotation.x = Math.PI * 0.5;
        valve.position.set(-L.caseW * 0.5 - L.rCanister - 0.008 * S, L.footH + L.lowerH * 0.54, halfCan - 0.004 * S);
        animGroup.add(valve);
        valveGeo.dispose();

        const glowBandGeo = makeLatheProfile([
            [L.rCanister * 0.96, -0.010 * S], [L.rCanister * 1.08, -0.008 * S],
            [L.rCanister * 1.08, 0.008 * S], [L.rCanister * 0.96, 0.010 * S]
        ], 14);
        const glowBand = makeMesh('side_canister_charge_ring', glowBandGeo, matCore, false);
        glowBand.rotation.x = Math.PI * 0.5;
        glowBand.position.set(-L.caseW * 0.5 - L.rCanister - 0.008 * S, L.footH + L.lowerH * 0.54, 0);
        animGroup.add(glowBand);
        glowBandGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.caseH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_repair_kit_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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