// Asset: space_radar_mast | Pack: space_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'space_radar_mast',
    name: 'Space Radar Mast',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'radar_sweep', 'pipe_ports'],
    sceneTags: ['space', 'radar', 'mast', 'antenna', 'scifi', 'communications', 'machinery', 'beacon'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'deep_space_slate', 'mars_outpost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        mastTiers: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        dishTiltDeg: { type: 'number', group: 'proportion', default: 28, min: 10, max: 55, step: 5 },
        hasAuxArray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Relay Mast', values: { colorway: 'orbital_white', accentColor: '', mastTiers: 3, dishTiltDeg: 28, hasAuxArray: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost Dish', values: { colorway: 'deep_space_slate', accentColor: '', mastTiers: 2, dishTiltDeg: 15, hasAuxArray: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Deep-Space Tall Array', values: { colorway: 'mars_outpost', accentColor: '', mastTiers: 4, dishTiltDeg: 40, hasAuxArray: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Active Sweep', values: { colorway: 'orbital_white', accentColor: '#00E5FF', mastTiers: 3, dishTiltDeg: 35, hasAuxArray: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Slate Scanner', values: { colorway: 'deep_space_slate', accentColor: '#FF9E2C', mastTiers: 3, dishTiltDeg: 20, hasAuxArray: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['space_solar_array', 'space_habitat_dome', 'space_cargo_rover', 'space_landing_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'deep_space_slate', 'mars_outpost'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mastTiers = clampInt(options.mastTiers, 2, 4, 3);
    const dishTiltDeg = clamp(options.dishTiltDeg, 10, 55, 28);
    const hasAuxArray = options.hasAuxArray !== undefined ? Boolean(options.hasAuxArray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, mastTiers, dishTiltDeg, hasAuxArray, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { hull: '#E6ECF2', frame: '#3A414A', metal: '#D4A24C', base: '#2A3038', rubber: '#22262D', glow: '#00E5FF' },
        deep_space_slate: { hull: '#4A5464', frame: '#2B313C', metal: '#B8C4D0', base: '#1E222A', rubber: '#181B22', glow: '#3FB950' },
        mars_outpost: { hull: '#D86A3A', frame: '#3C3A42', metal: '#D4A24C', base: '#3A2F2A', rubber: '#24201E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseH = 0.20 * S;
    const bayH = 0.56 * S;
    const tierH = 0.46 * S;
    const mastBaseY = baseH + bayH - 0.04 * S;
    const mastTopY = mastBaseY + mastTiers * tierH;
    const slewY = mastTopY + 0.14 * S;

    const L = strictLayout({
        S, mastTiers, dishTiltRad: (dishTiltDeg * Math.PI) / 180,
        baseW: 1.32 * S, baseH, baseD: 1.32 * S,
        bayW: 0.84 * S, bayH, bayD: 0.78 * S,
        portY: baseH + 0.26 * S,
        tierH, mastBaseY, mastTopY, slewY,
        mastBotHalf: 0.28 * S, mastTopHalf: 0.21 * S,
        rMastCore: 0.075 * S, rSlew: 0.34 * S, rTurretDrum: 0.28 * S,
        yokeHalfX: 0.25 * S, yokeH: 0.44 * S,
        rDish: 0.64 * S, dishDepth: 0.22 * S, feedDistZ: 0.48 * S,
        rGauge: 0.095 * S, smooth: roleProfile.smoothness || 2.45
    });

    const matBase = makeMat('mat_radar_base', 'stone_mineral', { color: pal.base, roughness: 0.88, metalness: 0.04 });
    const matRubber = makeMat('mat_radar_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.84, metalness: 0.04, microKind: 'rubber' });
    const matFrame = makeMat('mat_radar_frame', 'secondary_trim', { color: pal.frame, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.78, microKind: 'panel_lines' });
    const matHull = makeMat('mat_radar_hull', 'primary_surface', { color: pal.hull, roughness: 0.36, metalness: 0.14, hdrMetalness: 0.28, microKind: 'panel_lines' });
    const matMetal = makeMat('mat_radar_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });

    const matRotFrame = makeMat('mat_radar_rot_frame', 'secondary_trim', { color: pal.frame, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.78, aoAxis: 'radial_y', microKind: 'panel_lines' });
    const matRotHull = makeMat('mat_radar_rot_hull', 'primary_surface', { color: pal.hull, roughness: 0.36, metalness: 0.14, hdrMetalness: 0.28, aoAxis: 'radial_y', microKind: 'panel_lines' });
    const matRotMetal = makeMat('mat_radar_rot_metal', 'metal_hardware', { color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y' });

    const matGlass = makeMat('mat_radar_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.62, depthWrite: false
    });
    const matBeacon = makeMat('mat_radar_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_radar_hull) matByName.mat_radar_hull.color.set(p.hull);
        if (matByName.mat_radar_rot_hull) matByName.mat_radar_rot_hull.color.set(p.hull);
        if (matByName.mat_radar_frame) matByName.mat_radar_frame.color.set(p.frame);
        if (matByName.mat_radar_rot_frame) matByName.mat_radar_rot_frame.color.set(p.frame);
        if (matByName.mat_radar_metal) matByName.mat_radar_metal.color.set(p.metal);
        if (matByName.mat_radar_rot_metal) matByName.mat_radar_rot_metal.color.set(p.metal);
        if (matByName.mat_radar_base) matByName.mat_radar_base.color.set(p.base);
        if (matByName.mat_radar_beacon) {
            matByName.mat_radar_beacon.color.set(g);
            setDayEmissive(matByName.mat_radar_beacon, g, 0.32);
            setNightEmissive(matByName.mat_radar_beacon, g, 1.55);
        }
    });

    const baseSlab = markNamedPart(makeMesh('radar_base_pad', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.045 * S, 2, L.smooth, 0.92)), matBase));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const outriggerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.24 * S, 0.025 * S, 2, 2.5));
    const boltGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.032 * S], [0.026 * S, 0.042 * S], [0, 0.042 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`radar_anchor_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, outriggerGeo, matFrame);
            foot.position.set(sx * (L.baseW * 0.44), 0.07 * S, sz * (L.baseD * 0.44));
            animGroup.add(foot);
            const bolt = makeMesh(`radar_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
            bolt.position.set(sx * (L.baseW * 0.44), 0.135 * S, sz * (L.baseD * 0.44));
            animGroup.add(bolt);
        }
    }
    outriggerGeo.dispose();
    boltGeo.dispose();

    const bayHousing = markNamedPart(makeMesh('radar_electronics_bay', bakeConvexEdgeHighlight(makeRoundedBox(L.bayW, L.bayH, L.bayD, 0.045 * S, 2, L.smooth, 0.95)), matHull));
    bayHousing.position.set(0, L.baseH + L.bayH * 0.5 - 0.015 * S, 0);
    animGroup.add(bayHousing);

    const bayTrim = makeMesh('radar_bay_skirt', makeRoundedBox(L.bayW + 0.05 * S, 0.08 * S, L.bayD + 0.05 * S, 0.02 * S, 2, 2.5), matFrame);
    bayTrim.position.set(0, L.baseH + 0.03 * S, 0);
    animGroup.add(bayTrim);

    const screenRecess = makeMesh('radar_screen_bezel', makeRecessedPanel(0.42 * S, 0.30 * S, 0.06 * S, 0.038 * S, 0.028 * S, 0.010 * S, { face: '+z' }), matFrame);
    screenRecess.position.set(-0.14 * S, L.baseH + 0.30 * S, L.bayD * 0.5 + 0.018 * S);
    animGroup.add(screenRecess);

    const matScopeDecal = makeCanvasDecal('mat_radar_scope_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B1622';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1E4660';
        ctx2d.lineWidth = 4;
        for (let r = 1; r <= 3; r++) {
            ctx2d.beginPath();
            ctx2d.arc(w * 0.38, h * 0.52, r * w * 0.10, 0, Math.PI * 2);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.38, h * 0.52);
        ctx2d.lineTo(w * 0.62, h * 0.26);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath(); ctx2d.arc(w * 0.54, h * 0.38, 9, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.fillStyle = '#DCE8F4';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('ORBITAL', w * 0.68, h * 0.32, w * 0.28);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillText('LOCK 04', w * 0.68, h * 0.54, w * 0.28);
        ctx2d.fillStyle = '#9BB4C8';
        ctx2d.fillText('AZ 360', w * 0.68, h * 0.76, w * 0.28);
    }, { width: 256, height: 192, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('radar_scope_screen', screenRecess, matScopeDecal, [0.33 * S, 0.21 * S], { face: '+z', insideRecess: true, recessDepth: 0.022 * S, surfaceOffset: 0.004 * S, parent: animGroup });

    const gaugeCupGeo = makeLatheProfile([[0, 0], [L.rGauge, 0], [L.rGauge, 0.042 * S], [L.rGauge * 0.88, 0.048 * S], [0, 0.048 * S]], 16);
    gaugeCupGeo.rotateX(Math.PI * 0.5);
    const gaugeCup = makeMesh('radar_power_gauge_cup', gaugeCupGeo, matMetal);
    gaugeCup.position.set(0.24 * S, L.baseH + 0.30 * S, L.bayD * 0.5 - 0.008 * S);
    animGroup.add(gaugeCup);
    gaugeCupGeo.dispose();

    const matDialDecal = makeCanvasDecal('mat_radar_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141B24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, Math.PI * 0.75, Math.PI * 2.25); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#E6ECF2';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });
    const dialDiam = L.rGauge * 1.62;
    mountSurfaceDecal('radar_power_dial', gaugeCup, matDialDecal, [dialDiam, dialDiam], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    const finGeo = makeRoundedBox(0.60 * S, 0.036 * S, 0.065 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`radar_rear_radiator_${i + 1}`, finGeo, matFrame);
        fin.position.set(0, L.baseH + 0.14 * S + i * 0.10 * S, -L.bayD * 0.5 - 0.015 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const flangeGeo = makeLatheProfile([[0, 0], [0.13 * S, 0], [0.13 * S, 0.035 * S], [0.095 * S, 0.035 * S], [0.095 * S, 0.15 * S], [0.115 * S, 0.15 * S], [0.115 * S, 0.18 * S], [0, 0.18 * S]], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`radar_conduit_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.bayW * 0.5 - 0.02 * S), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    if (hasAuxArray) {
        const auxBox = makeMesh('radar_aux_transceiver', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.28 * S, 0.24 * S, 0.024 * S, 2, 2.5)), matFrame);
        auxBox.position.set(L.bayW * 0.5 + 0.10 * S, L.baseH + 0.42 * S, -0.18 * S);
        animGroup.add(auxBox);
        const whipTopY = Math.min(L.slewY - 0.22 * S, L.baseH + 0.56 * S + 0.62 * S);
        const whip = makeStrutBetween('radar_aux_whip', [L.bayW * 0.5 + 0.12 * S, L.baseH + 0.54 * S, -0.18 * S], [L.bayW * 0.5 + 0.14 * S, whipTopY, -0.18 * S], [0.022 * S, 0.010 * S], matMetal, { embedA: 0.02 * S, embedB: 0, radialSeg: 8, parent: animGroup });
        whip.castShadow = true;
        const whipTip = makeMesh('radar_aux_tip', new THREE.SphereGeometry(0.028 * S, 10, 8), matBeacon, false);
        whipTip.position.set(L.bayW * 0.5 + 0.14 * S, whipTopY + 0.018 * S, -0.18 * S);
        animGroup.add(whipTip);
    }

    const mastGroup = markNamedPart(makeGroup('radar_mast_tower'));
    animGroup.add(mastGroup);

    const coreGeo = makeLatheProfile([[0, L.mastBaseY], [L.rMastCore * 1.35, L.mastBaseY], [L.rMastCore * 1.35, L.mastBaseY + 0.08 * S], [L.rMastCore, L.mastBaseY + 0.11 * S], [L.rMastCore, L.mastTopY], [0, L.mastTopY]], 12);
    mastGroup.add(makeMesh('radar_mast_core_conduit', coreGeo, matRubber));
    coreGeo.dispose();

    const cornerSigns = [[1, 1], [-1, 1], [-1, -1], [1, -1]];
    for (let c = 0; c < 4; c++) {
        const [sx, sz] = cornerSigns[c];
        makeStrutBetween(
            `radar_mast_leg_${c + 1}`,
            [sx * L.mastBotHalf, L.mastBaseY, sz * L.mastBotHalf],
            [sx * L.mastTopHalf, L.mastTopY, sz * L.mastTopHalf],
            [0.036 * S, 0.028 * S],
            matHull,
            { embedA: 0.03 * S, embedB: 0.03 * S, radialSeg: 8, parent: mastGroup }
        );
    }

    for (let t = 0; t < mastTiers; t++) {
        const u0 = t / mastTiers;
        const u1 = (t + 1) / mastTiers;
        const y0 = L.mastBaseY + t * L.tierH;
        const y1 = L.mastBaseY + (t + 1) * L.tierH;
        const h0 = L.mastBotHalf + (L.mastTopHalf - L.mastBotHalf) * u0;
        const h1 = L.mastBotHalf + (L.mastTopHalf - L.mastBotHalf) * u1;

        const ringW = h1 * 2 + 0.08 * S;
        const ring = makeMesh(`radar_mast_collar_${t + 1}`, makeRoundedBox(ringW, 0.055 * S, ringW, 0.014 * S, 1, 2.5), matFrame);
        ring.position.set(0, y1, 0);
        mastGroup.add(ring);

        for (let side = 0; side < 4; side++) {
            const [ax, az] = cornerSigns[side];
            const [bx, bz] = cornerSigns[(side + 1) % 4];
            const flip = (t + side) % 2 === 0;
            const pA = flip ? [ax * h0, y0 + 0.02 * S, az * h0] : [bx * h0, y0 + 0.02 * S, bz * h0];
            const pB = flip ? [bx * h1, y1 - 0.02 * S, bz * h1] : [ax * h1, y1 - 0.02 * S, az * h1];
            makeStrutBetween(`radar_mast_brace_${t + 1}_${side + 1}`, pA, pB, 0.017 * S, matFrame, { embedA: 0.015 * S, embedB: 0.015 * S, radialSeg: 6, parent: mastGroup });
        }
    }

    const deckGeo = makeLatheProfile([
        [0, 0], [L.rSlew * 0.85, 0], [L.rSlew * 1.06, 0.05 * S], [L.rSlew * 1.06, 0.11 * S],
        [L.rSlew * 0.94, 0.14 * S], [0, 0.14 * S]
    ], 18);
    const slewDeck = markNamedPart(makeMesh('radar_slew_deck', deckGeo, matFrame));
    slewDeck.position.set(0, L.mastTopY, 0);
    animGroup.add(slewDeck);
    deckGeo.dispose();

    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'radar_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const drumGeo = makeLatheProfile([
        [0, -0.02 * S], [L.rTurretDrum * 1.08, -0.02 * S], [L.rTurretDrum * 1.08, 0.05 * S],
        [L.rTurretDrum, 0.07 * S], [L.rTurretDrum, 0.17 * S], [L.rTurretDrum * 0.88, 0.21 * S], [0, 0.21 * S]
    ], 18);
    turretYawPivot.add(markNamedPart(makeMesh('radar_turret_drum', drumGeo, matRotFrame)));
    drumGeo.dispose();

    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.yokeH, 0.24 * S, 0.024 * S, 2, 2.5, 0.82));
    const capGeo = makeLatheProfile([[0, 0], [0.085 * S, 0], [0.085 * S, 0.045 * S], [0.062 * S, 0.065 * S], [0, 0.065 * S]], 14);
    for (const sgn of [-1, 1]) {
        const yoke = makeMesh(`radar_yoke_arm_${sgn > 0 ? 'l' : 'r'}`, yokeGeo, matRotHull);
        yoke.position.set(sgn * L.yokeHalfX, L.yokeH * 0.5 + 0.06 * S, 0.02 * S);
        turretYawPivot.add(yoke);

        const cap = makeMesh(`radar_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matRotMetal);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.yokeHalfX + 0.045 * S), L.yokeH, 0.02 * S);
        turretYawPivot.add(cap);
    }
    yokeGeo.dispose();
    capGeo.dispose();

    const bustle = makeMesh('radar_counterweight_bustle', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.24 * S, 0.26 * S, 0.03 * S, 2, 2.5)), matRotHull);
    bustle.position.set(0, 0.21 * S, -0.24 * S);
    turretYawPivot.add(bustle);

    const matHazardDecal = makeCanvasDecal('mat_radar_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D4A24C';
        for (let i = -h; i < w + h; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0); ctx2d.lineTo(i + 22, 0);
            ctx2d.lineTo(i - 18, h); ctx2d.lineTo(i - 40, h);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#14181F';
        ctx2d.fillRect(w * 0.14, h * 0.24, w * 0.72, h * 0.52);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RF-ARRAY', w * 0.5, h * 0.58, w * 0.64);
    }, { width: 256, height: 128 });
    mountSurfaceDecal('radar_bustle_stencil', bustle, matHazardDecal, [0.30 * S, 0.14 * S], { face: '-z', surfaceOffset: 0.0045 * S, parent: turretYawPivot });

    const beaconStalk = makeStrutBetween('radar_beacon_stalk', [-0.15 * S, 0.30 * S, -0.32 * S], [-0.15 * S, 0.56 * S, -0.32 * S], [0.022 * S, 0.016 * S], matRotMetal, { embedA: 0.02 * S, embedB: 0, radialSeg: 8, parent: turretYawPivot });
    beaconStalk.castShadow = true;
    const beaconOrb = makeMesh('radar_warning_beacon', new THREE.SphereGeometry(0.052 * S, 12, 10), matBeacon, false);
    beaconOrb.position.set(-0.15 * S, 0.59 * S, -0.32 * S);
    turretYawPivot.add(beaconOrb);

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.yokeH, 0.02 * S], {
        role: 'dish_elevation', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-60, 15] }
    }));
    const dishOffset = makeOffsetGroup(barrelPitchPivot, 'dish_tilt_offset', { rot: [-L.dishTiltRad, 0, 0] });

    const dishPts = [];
    const segs = 10;
    dishPts.push([0, -0.055 * S]);
    for (let i = 1; i <= segs; i++) {
        const u = i / segs;
        const r = u * L.rDish;
        const yBack = u * u * L.dishDepth - 0.055 * S * (1 - u * 0.35);
        dishPts.push([r, yBack]);
    }
    dishPts.push([L.rDish + 0.018 * S, L.dishDepth + 0.015 * S]);
    dishPts.push([L.rDish - 0.012 * S, L.dishDepth + 0.032 * S]);
    for (let i = segs - 1; i >= 1; i--) {
        const u = i / segs;
        const r = u * (L.rDish - 0.018 * S);
        const yFront = u * u * L.dishDepth + 0.012 * S;
        dishPts.push([r, yFront]);
    }
    dishPts.push([0, 0.012 * S]);

    const dishGeo = makeLatheProfile(dishPts, 24);
    dishGeo.rotateX(Math.PI * 0.5);
    const dishMesh = markNamedPart(makeMesh('radar_parabolic_dish', dishGeo, matRotHull));
    dishOffset.add(dishMesh);
    dishGeo.dispose();

    const hubGeo = makeLatheProfile([[0, -0.14 * S], [0.16 * S, -0.14 * S], [0.19 * S, -0.09 * S], [0.19 * S, 0.04 * S], [0.12 * S, 0.08 * S], [0, 0.08 * S]], 16);
    hubGeo.rotateX(Math.PI * 0.5);
    dishOffset.add(makeMesh('radar_dish_back_hub', hubGeo, matRotFrame));
    hubGeo.dispose();

    for (let k = 0; k < 4; k++) {
        const ang = (k * Math.PI) / 2 + Math.PI * 0.25;
        const rEnd = L.rDish * 0.84;
        const zEnd = 0.84 * 0.84 * L.dishDepth - 0.035 * S;
        makeStrutBetween(
            `radar_dish_back_rib_${k + 1}`,
            [Math.cos(ang) * 0.14 * S, Math.sin(ang) * 0.14 * S, -0.09 * S],
            [Math.cos(ang) * rEnd, Math.sin(ang) * rEnd, zEnd],
            [0.026 * S, 0.016 * S],
            matRotFrame,
            { embedA: 0.02 * S, embedB: 0.018 * S, radialSeg: 6, parent: dishOffset }
        );
    }

    for (let s = 0; s < 3; s++) {
        const ang = (s * Math.PI * 2) / 3 + Math.PI * 0.5;
        const rAnchor = L.rDish * 0.72;
        const zAnchor = 0.72 * 0.72 * L.dishDepth + 0.005 * S;
        makeStrutBetween(
            `radar_feed_strut_${s + 1}`,
            [Math.cos(ang) * rAnchor, Math.sin(ang) * rAnchor, zAnchor],
            [Math.cos(ang) * 0.055 * S, Math.sin(ang) * 0.055 * S, L.feedDistZ - 0.03 * S],
            [0.018 * S, 0.014 * S],
            matRotMetal,
            { embedA: 0.02 * S, embedB: 0.02 * S, radialSeg: 6, parent: dishOffset }
        );
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', dishOffset, [0, 0, L.feedDistZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const feedGeo = makeLatheProfile([[0, -0.08 * S], [0.068 * S, -0.08 * S], [0.095 * S, 0.01 * S], [0.082 * S, 0.07 * S], [0, 0.07 * S]], 14);
    feedGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('radar_feedhorn_body', feedGeo, matRotFrame));
    feedGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(0.068 * S, 0.014 * S, 8, 16);
    const coreRing = makeMesh('radar_feedhorn_core_ring', coreRingGeo, matBeacon, false);
    coreRing.position.set(0, 0, 0.045 * S);
    corePivot.add(coreRing);
    coreRingGeo.dispose();

    const lensGeo = new THREE.SphereGeometry(0.056 * S, 12, 8);
    lensGeo.scale(1, 1, 0.55);
    const lensMesh = makeMesh('radar_feedhorn_lens', lensGeo, matGlass, false);
    lensMesh.position.set(0, 0, 0.062 * S);
    corePivot.add(lensMesh);
    lensGeo.dispose();

    const dipoleGeo = makeRoundedBox(0.14 * S, 0.036 * S, 0.05 * S, 0.010 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const dipole = makeMesh(`radar_rim_dipole_${sgn > 0 ? 'l' : 'r'}`, dipoleGeo, matRotMetal);
        dipole.position.set(sgn * (L.rDish + 0.04 * S), 0, L.dishDepth);
        dishOffset.add(dipole);
    }
    dipoleGeo.dispose();

    addSocket('port_a', animGroup, [-(L.bayW * 0.5 + 0.16 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.bayW * 0.5 + 0.16 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('turret_muzzle', dishOffset, [0, 0, L.feedDistZ + 0.09 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider(baseSlab, { name: 'col_radar_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(mastGroup, { name: 'col_radar_mast', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYawPivot, { name: 'col_radar_head', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'bottom-only', rigMetrics: {}
    });
}