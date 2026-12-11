// Asset: tactical_karambit_sheath | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Rig: hinge_mechanism | Pivot: attach-point | Curved Kydex Karambit Sheath w/ Tek-Lok & Thumb-Break

export const meta = {
    id: 'tactical_karambit_sheath',
    name: 'Tactical Karambit Sheath',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_hip', 'equippable_back', 'openable_retention_latch', 'holster_melee'],
    sceneTags: ['sheath', 'karambit', 'tactical', 'holster', 'wearable', 'scifi_trooper'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'matte_obsidian', options: ['matte_obsidian', 'coyote_tan', 'ranger_olive', 'cyber_arctic'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        curveArc: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasFerroRod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Recon', values: { colorway: 'matte_obsidian', fitClearance: 1.0, curveArc: 1.0, openAmount: 0.0, hasFerroRod: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low-Profile Olive', values: { colorway: 'ranger_olive', fitClearance: 0.9, curveArc: 0.8, openAmount: 0.0, hasFerroRod: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Coyote Field Kit', values: { colorway: 'coyote_tan', fitClearance: 1.15, curveArc: 1.2, openAmount: 0.4, hasFerroRod: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Quick-Draw', values: { colorway: 'matte_obsidian', fitClearance: 1.05, curveArc: 1.05, openAmount: 0.8, hasFerroRod: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Talon', values: { colorway: 'cyber_arctic', fitClearance: 1.0, curveArc: 1.25, openAmount: 0.2, hasFerroRod: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_karambit_blade', 'molle_utility_belt', 'recon_chest_rig', 'tactical_leg_holster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, lodSeg,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['matte_obsidian', 'coyote_tan', 'ranger_olive', 'cyber_arctic'], 'matte_obsidian');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const curveArc = clamp(options.curveArc, 0.75, 1.25, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasFerroRod = options.hasFerroRod !== undefined ? Boolean(options.hasFerroRod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, curveArc, openAmount, hasFerroRod, nightMode, scale: S });

    const PALETTES = {
        matte_obsidian: { kydex: '#2E333B', trim: '#1F2329', rubber: '#3A414A', hardware: '#B8C4D0', accent: '#00E5FF', cord: '#C93B4B' },
        coyote_tan: { kydex: '#9C7C54', trim: '#5A4630', rubber: '#3D352B', hardware: '#D4A24C', accent: '#FF9E2C', cord: '#4E5840' },
        ranger_olive: { kydex: '#425943', trim: '#2A362B', rubber: '#2E333B', hardware: '#8E99A2', accent: '#76FF03', cord: '#D4A24C' },
        cyber_arctic: { kydex: '#DCE4EC', trim: '#525964', rubber: '#2E333B', hardware: '#B8C4D0', accent: '#00E5FF', cord: '#2F6FD6' }
    };
    const pal = PALETTES[colorway] || PALETTES.matte_obsidian;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('ammo_quiver', { fitClearance, buildWidth: roleProfile.hostBuildWidth, pauldronsTier: roleProfile.recommendedPauldronsTier });

    const L = strictLayout({
        S,
        fitClearance,
        curveArc,
        openAmount,
        hasFerroRod,
        mountBackThick: 0.022 * S,
        mountW: 0.092 * S,
        mountH: 0.128 * S,
        swayZ: Math.max(0.036 * S, (clr.mountZ || 0.036) * S * fitClearance),
        sheathLocalZ: 0.026 * S,
        flangeThick: 0.012 * S,
        shellHalfThick: 0.020 * S,
        throatHalfW: 0.042 * S,
        bellyHalfW: 0.046 * S,
        tipHalfW: 0.019 * S,
        rGrommet: 0.0085 * S,
        rScrew: 0.009 * S,
        rFerro: 0.0082 * S,
        rCord: 0.0042 * S
    });

    const makeSuperOval = (rx, ry, segs = 12) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            const ca = Math.cos(a);
            const sa = Math.sin(a);
            pts.push([Math.sign(ca) * Math.pow(Math.abs(ca), 0.78) * rx, Math.sign(sa) * Math.pow(Math.abs(sa), 0.78) * ry]);
        }
        return pts;
    };
    const sFront = makeSuperOval(L.shellHalfThick * 1.06, L.throatHalfW * 0.96, 12);
    const sMid = makeSuperOval(L.shellHalfThick * 1.12, L.bellyHalfW, 12);
    const sRear = makeSuperOval(L.shellHalfThick * 0.62, L.tipHalfW, 12);

    const matKydex = makeMat('mat_kydex_shell', 'primary_surface', {
        color: pal.kydex, roughness: 0.48, metalness: 0.08, microTexture: true, microKind: 'carbon_weave', normalScale: 0.65, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_polymer_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.04, microTexture: true, microKind: 'panel_lines', normalScale: 0.5
    });
    const matRubber = makeMat('mat_rubber_grip', 'cloth_accent', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'knurled_grip', normalScale: 0.7
    });
    const matCord = makeMat('mat_paracord', 'cloth_accent', {
        color: pal.cord, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'cloth_fold', normalScale: 0.6
    });
    const matHardware = makeMat('mat_metal_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCavity = makeMat('mat_cavity_dark', 'stone_mineral', {
        color: '#171A1F', roughness: 0.90, metalness: 0.02
    });
    const matTritium = makeMat('mat_tritium_core', 'emissive_core', {
        color: pal.accent, roughness: 0.12, metalness: 0.10,
        emissive: pal.accent, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: pal.accent, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.accent, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matSpecDecal = makeCanvasDecal('mat_spec_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(230, 238, 246, 0.88)';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = 'rgba(230, 238, 246, 0.92)';
        ctx.font = 'bold 64px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('KRB-09', 42, h * 0.36, w - 180);
        ctx.font = 'bold 34px sans-serif';
        ctx.fillStyle = 'rgba(212, 162, 76, 0.95)';
        ctx.fillText('KYDEX LOCK // MK.IV', 42, h * 0.68, w - 120);
        ctx.beginPath();
        ctx.moveTo(w - 110, h * 0.28);
        ctx.lineTo(w - 52, h * 0.50);
        ctx.lineTo(w - 110, h * 0.72);
        ctx.strokeStyle = 'rgba(212, 162, 76, 0.95)';
        ctx.lineWidth = 10;
        ctx.stroke();
    }, { width: 512, height: 256, roughness: 0.55, metalness: 0.04, transparent: true });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.matte_obsidian;
        if (matByName.mat_kydex_shell) matByName.mat_kydex_shell.color.set(p.kydex);
        if (matByName.mat_polymer_trim) matByName.mat_polymer_trim.color.set(p.trim);
        if (matByName.mat_rubber_grip) matByName.mat_rubber_grip.color.set(p.rubber);
        if (matByName.mat_paracord) matByName.mat_paracord.color.set(p.cord);
        if (matByName.mat_metal_hardware) matByName.mat_metal_hardware.color.set(p.hardware);
        if (matByName.mat_tritium_core) {
            matByName.mat_tritium_core.color.set(p.accent);
            setDayEmissive(matByName.mat_tritium_core, p.accent, 0.35);
            setNightEmissive(matByName.mat_tritium_core, p.accent, 1.65);
        }
    });

    // --- 1. Rigid Tek-Lok / MOLLE Mounting Backplate on animGroup (mounting face at z = 0 facing -Z) ---
    const mountBackplate = markNamedPart(makeMesh(
        'mount_backplate',
        makeRoundedBox(L.mountW, L.mountH, L.mountBackThick, 0.008 * S, 2, 2.35),
        matTrim
    ));
    mountBackplate.position.set(0, 0.012 * S, L.mountBackThick * 0.5);
    animGroup.add(mountBackplate);

    const molleRecess = makeMesh(
        'mount_molle_recess',
        makeRecessedPanel(L.mountW * 0.80, L.mountH * 0.72, 0.012 * S, 0.010 * S, 0.007 * S, 0.002 * S, { face: '-z' }),
        matRubber
    );
    molleRecess.position.set(0, 0.012 * S, 0.004 * S);
    animGroup.add(molleRecess);

    const swivelHubGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.028 * S, 0.005 * S], [0.022 * S, 0.008 * S],
        [0.022 * S, L.swayZ - L.mountBackThick + 0.016 * S], [0, L.swayZ - L.mountBackThick + 0.016 * S]
    ], lodSeg(14, 10));
    swivelHubGeo.rotateX(Math.PI * 0.5);
    const mountSwivelHub = markNamedPart(makeMesh('mount_swivel_hub', swivelHubGeo, matHardware));
    mountSwivelHub.position.set(0, 0.012 * S, L.mountBackThick - 0.006 * S);
    animGroup.add(mountSwivelHub);

    // --- 2. Hinged Tek-Lok Belt Clamp Lever (lever_pivot on animGroup) ---
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, -L.mountH * 0.44 + 0.012 * S, 0.006 * S], {
        role: 'belt_clip_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 42] }, defaultOpenRatio: 0
    }));
    const hingePinGeo = makeLatheProfile([[0, -0.040 * S], [0.0055 * S, -0.040 * S], [0.0055 * S, 0.040 * S], [0, 0.040 * S]], 10);
    hingePinGeo.rotateZ(Math.PI * 0.5);
    leverPivot.add(makeMesh('belt_clip_hinge_pin', hingePinGeo, matHardware));

    const clipArm = markNamedPart(makeMesh('belt_clip_arm', makeRoundedBox(L.mountW * 0.72, L.mountH * 0.76, 0.014 * S, 0.005 * S, 2, 2.3), matTrim));
    clipArm.position.set(0, L.mountH * 0.38, -0.010 * S);
    const clipLatchTab = makeMesh('belt_clip_latch_tab', makeRoundedBox(0.036 * S, 0.020 * S, 0.018 * S, 0.005 * S, 2, 2.4), matCord);
    clipLatchTab.position.set(0, L.mountH * 0.76, -0.004 * S);
    leverPivot.add(clipArm, clipLatchTab);

    // --- 3. Articulated Sheath Body Host (pack_sway_pivot) ---
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, 0.012 * S, L.swayZ], {
        role: 'sheath_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 14], z: [-6, 6] }
    }));

    // Curved karambit centerline spline in packSwayPivot local XY plane (z = L.sheathLocalZ)
    const arcX = 0.145 * L.curveArc * S;
    const spine2D = [
        [-0.010 * S, 0.145 * S],
        [0.006 * S, 0.068 * S],
        [0.038 * L.curveArc * S, -0.018 * S],
        [0.088 * L.curveArc * S, -0.092 * S],
        [arcX, -0.142 * S]
    ];
    const evalSpine = (t) => {
        const segs = spine2D.length - 1;
        const ft = clamp(t, 0, 1, 0) * segs;
        const i = Math.min(segs - 1, Math.floor(ft));
        const u = ft - i;
        const p0 = spine2D[i];
        const p1 = spine2D[i + 1];
        const x = p0[0] + (p1[0] - p0[0]) * u;
        const y = p0[1] + (p1[1] - p0[1]) * u;
        const dx = p1[0] - p0[0];
        const dy = p1[1] - p0[1];
        const len = Math.hypot(dx, dy) || 1;
        // Tangent points downward along blade; outward convex normal points toward -X/-Y, concave inner normal toward +X/+Y
        return { x, y, tx: dx / len, ty: dy / len, nx: -dy / len, ny: dx / len };
    };

    const loftPath = spine2D.map(([x, y]) => [x, y, L.sheathLocalZ]);
    const shellGeo = makeLoftSurface(loftPath, [
        { t: 0.00, profile: sFront, scaleX: 1.0, scaleY: 1.0 },
        { t: 0.30, profile: sMid, scaleX: 1.05, scaleY: 1.04 },
        { t: 0.65, profile: sMid, scaleX: 0.92, scaleY: 0.88 },
        { t: 0.90, profile: sRear, scaleX: 0.85, scaleY: 0.82 },
        { t: 1.00, profile: sRear, scaleX: 0.48, scaleY: 0.52 }
    ], { tubularSeg: lodSeg(22, 14), radialSeg: lodSeg(14, 10), normalHint: [0, 0, 1], smoothCapNormals: true });
    const sheathShell = markNamedPart(makeMesh('sheath_shell_outer', shellGeo, matKydex));
    packSwayPivot.add(sheathShell);

    // Perimeter thermoformed Kydex pancake flange hugging the curved blade pocket
    const flangeSamples = 11;
    const outerEdge = [];
    const innerEdge = [];
    for (let i = 0; i <= flangeSamples; i++) {
        const t = i / flangeSamples;
        const sp = evalSpine(t);
        const halfW = (t < 0.35 ? L.throatHalfW + (L.bellyHalfW - L.throatHalfW) * (t / 0.35)
            : L.bellyHalfW + (L.tipHalfW - L.bellyHalfW) * ((t - 0.35) / 0.65)) + 0.017 * S;
        outerEdge.push([sp.x - sp.nx * halfW, sp.y - sp.ny * halfW]);
        innerEdge.push([sp.x + sp.nx * halfW, sp.y + sp.ny * halfW]);
    }
    const flangePoly = [...outerEdge, ...innerEdge.reverse()];
    const flangeGeo = makeBeveledExtrude(flangePoly, L.flangeThick, 0.0035 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 2 });
    const sheathFlange = markNamedPart(makeMesh('sheath_flange_plate', flangeGeo, matKydex));
    sheathFlange.position.set(0, 0, L.sheathLocalZ - L.flangeThick * 0.5);
    packSwayPivot.add(sheathFlange);

    // Secondary raised blade-spine contour ridge on +Z face
    const ridgePts = [0.08, 0.32, 0.60, 0.84].map((t) => {
        const sp = evalSpine(t);
        return [sp.x - sp.nx * 0.008 * S, sp.y - sp.ny * 0.008 * S, L.sheathLocalZ + L.shellHalfThick * 0.96];
    });
    const sheathRidge = makeMesh('sheath_blade_ridge', makeTaperedTube(ridgePts, [0.011 * S, 0.012 * S, 0.009 * S, 0.005 * S], lodSeg(14, 10), 8, { profile: 'd_trim', normalHint: [0, 0, 1] }), matTrim);
    packSwayPivot.add(sheathRidge);

    // Sculpted upper throat collar + recessed dark blade entry slot (top_down polish)
    const topSp = evalSpine(0.0);
    const throatAngle = Math.atan2(topSp.tx, -topSp.ty);
    const throatCollar = markNamedPart(makeMesh('sheath_throat_collar', makeRoundedBox(L.throatHalfW * 2.28, 0.026 * S, L.shellHalfThick * 2.38, 0.007 * S, 2, 2.4), matTrim));
    throatCollar.position.set(topSp.x, topSp.y + 0.004 * S, L.sheathLocalZ);
    throatCollar.rotation.z = throatAngle;
    packSwayPivot.add(throatCollar);

    const throatCavity = makeMesh('sheath_throat_cavity', makeRoundedBox(L.throatHalfW * 1.48, 0.014 * S, 0.014 * S, 0.003 * S, 2, 2.2), matCavity);
    throatCavity.position.set(topSp.x, topSp.y + 0.013 * S, L.sheathLocalZ);
    throatCavity.rotation.z = throatAngle;
    packSwayPivot.add(throatCavity);

    // Reinforced tip bumper & brass drainage grommet
    const tipSp = evalSpine(1.0);
    const tipAngle = Math.atan2(tipSp.tx, -tipSp.ty);
    const tipBumper = markNamedPart(makeMesh('sheath_tip_bumper', makeRoundedBox(L.tipHalfW * 2.35, 0.028 * S, L.shellHalfThick * 1.65, 0.008 * S, 2, 2.4), matRubber));
    tipBumper.position.set(tipSp.x + tipSp.tx * 0.008 * S, tipSp.y + tipSp.ty * 0.008 * S, L.sheathLocalZ);
    tipBumper.rotation.z = tipAngle;
    packSwayPivot.add(tipBumper);

    const drainGeo = makeLatheProfile([[0, -0.006 * S], [0.008 * S, -0.006 * S], [0.008 * S, 0.006 * S], [0, 0.006 * S]], 10);
    const drainGrommet = makeMesh('sheath_drain_grommet', drainGeo, matHardware);
    drainGrommet.position.set(tipSp.x + tipSp.tx * 0.020 * S, tipSp.y + tipSp.ty * 0.020 * S, L.sheathLocalZ);
    drainGrommet.rotation.z = tipAngle;
    packSwayPivot.add(drainGrommet);

    // Flat tactical badge plate on upper +Z cheek hosting the 512px spec decal
    const badgeSp = evalSpine(0.22);
    const badgePlate = makeMesh('sheath_badge_plate', makeRoundedBox(0.064 * S, 0.044 * S, 0.010 * S, 0.003 * S, 2, 2.3), matTrim);
    badgePlate.position.set(badgeSp.x - badgeSp.nx * 0.004 * S, badgeSp.y, L.sheathLocalZ + L.shellHalfThick * 0.88);
    packSwayPivot.add(badgePlate);
    mountSurfaceDecal('sheath_spec_decal', badgePlate, matSpecDecal, [0.056 * S, 0.036 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: packSwayPivot
    });

    // --- 4. Articulated Thumb-Break Retention Hood (lid_pivot at upper-rear throat rim, opens upward -X) ---
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', packSwayPivot, [topSp.x, topSp.y + 0.016 * S, L.sheathLocalZ - L.shellHalfThick * 1.05], {
        role: 'retention_latch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-85, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOpenOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

    const hingeKnuckleGeo = makeLatheProfile([[0, -0.024 * S], [0.0075 * S, -0.024 * S], [0.0075 * S, 0.024 * S], [0, 0.024 * S]], 10);
    hingeKnuckleGeo.rotateZ(Math.PI * 0.5);
    lidOpenOffset.add(makeMesh('retention_hinge_knuckle', hingeKnuckleGeo, matHardware));

    const strapArchPts = [
        [0, 0, 0],
        [0, 0.032 * S, 0.010 * S],
        [0, 0.038 * S, L.shellHalfThick * 1.95],
        [0, 0.004 * S, L.shellHalfThick * 2.25]
    ];
    const retentionStrap = markNamedPart(makeMesh(
        'retention_strap_arch',
        makeTaperedTube(strapArchPts, 0.016 * S, lodSeg(14, 10), 8, { profile: 'strap', aspect: 0.34, normalHint: [0, 0, 1] }),
        matRubber
    ));
    lidOpenOffset.add(retentionStrap);

    const thumbRamp = markNamedPart(makeMesh(
        'retention_thumb_ramp',
        makeRoundedBox(0.034 * S, 0.022 * S, 0.018 * S, 0.005 * S, 2, 2.4),
        matTrim
    ));
    thumbRamp.position.set(0, 0.036 * S, L.shellHalfThick * 2.10);
    thumbRamp.rotation.x = -0.35;
    lidOpenOffset.add(thumbRamp);

    const snapStudGeo = makeLatheProfile([[0, 0], [0.0095 * S, 0], [0.0095 * S, 0.005 * S], [0.007 * S, 0.0075 * S], [0, 0.0075 * S]], 12);
    snapStudGeo.rotateX(Math.PI * 0.5);
    const snapStud = makeMesh('retention_snap_stud', snapStudGeo, matHardware);
    snapStud.position.set(0, 0.006 * S, L.shellHalfThick * 2.30);
    lidOpenOffset.add(snapStud);

    // --- 5. Localized Tritium Locator Capsule (core_pivot, <= 10% emissive rule) ---
    const coreSp = evalSpine(0.48);
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', packSwayPivot, [coreSp.x - coreSp.nx * 0.010 * S, coreSp.y, L.sheathLocalZ + L.shellHalfThick * 1.05], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    }));
    const tritBezel = makeMesh('tritium_guard_bezel', makeRoundedBox(0.018 * S, 0.036 * S, 0.012 * S, 0.004 * S, 2, 2.3), matHardware);
    const tritVialGeo = makeLatheProfile([[0, -0.011 * S], [0.0045 * S, -0.011 * S], [0.0045 * S, 0.011 * S], [0, 0.011 * S]], 10);
    const tritVial = makeMesh('tritium_vial_core', tritVialGeo, matTritium, false);
    tritVial.position.set(0, 0, 0.0045 * S);
    corePivot.add(tritBezel, tritVial);

    // --- 6. Chunky 1.5x Brass/Steel Grommet Eyelets & Chicago Hex Screws ---
    const grommetGeo = makeLatheProfile([
        [0, -L.flangeThick * 0.65], [L.rGrommet, -L.flangeThick * 0.65], [L.rGrommet, -L.flangeThick * 0.42],
        [L.rGrommet * 0.72, -L.flangeThick * 0.42], [L.rGrommet * 0.72, L.flangeThick * 0.42],
        [L.rGrommet, L.flangeThick * 0.42], [L.rGrommet, L.flangeThick * 0.65], [0, L.flangeThick * 0.65]
    ], 12);
    grommetGeo.rotateX(Math.PI * 0.5);

    const grommetSpecs = [
        { t: 0.14, side: -1 }, { t: 0.44, side: -1 }, { t: 0.74, side: -1 },
        { t: 0.16, side: 1 }, { t: 0.50, side: 1 }, { t: 0.82, side: 1 }
    ];
    let lastOuterGrommetPos = [0, 0, L.sheathLocalZ];
    grommetSpecs.forEach((g, idx) => {
        const sp = evalSpine(g.t);
        const halfW = (g.t < 0.35 ? L.throatHalfW + (L.bellyHalfW - L.throatHalfW) * (g.t / 0.35)
            : L.bellyHalfW + (L.tipHalfW - L.bellyHalfW) * ((g.t - 0.35) / 0.65)) + 0.009 * S;
        const gx = sp.x + g.side * sp.nx * halfW;
        const gy = sp.y + g.side * sp.ny * halfW;
        const eyeMesh = makeMesh(`grommet_eyelet_${idx + 1}`, grommetGeo, matHardware);
        eyeMesh.position.set(gx, gy, L.sheathLocalZ);
        packSwayPivot.add(eyeMesh);
        if (idx === 2) lastOuterGrommetPos = [gx, gy, L.sheathLocalZ];
    });

    const hexScrewGeo = makeLatheProfile([[0, 0], [L.rScrew, 0], [L.rScrew, 0.006 * S], [L.rScrew * 0.75, 0.0085 * S], [0, 0.0085 * S]], 6);
    hexScrewGeo.rotateX(-Math.PI * 0.5);
    for (const [i, yOff] of [-0.032 * S, 0.032 * S].entries()) {
        const screw = makeMesh(`hex_screw_${i + 1}`, hexScrewGeo, matHardware);
        screw.position.set(0, yOff, L.sheathLocalZ - L.shellHalfThick * 0.85);
        packSwayPivot.add(screw);
    }

    // --- 7. Asymmetric Woven Paracord Lanyard & Titanium Bead ---
    const [lx, ly, lz] = lastOuterGrommetPos;
    const cordPts = [
        [lx, ly, lz],
        [lx - 0.036 * S, ly - 0.022 * S, lz + 0.006 * S],
        [lx - 0.056 * S, ly - 0.058 * S, lz - 0.004 * S],
        [lx - 0.022 * S, ly - 0.064 * S, lz - 0.008 * S],
        [lx, ly, lz - 0.004 * S]
    ];
    packSwayPivot.add(markNamedPart(makeMesh('paracord_loop', makeTaperedTube(cordPts, L.rCord, lodSeg(16, 10), 6), matCord)));

    const beadGeo = makeLatheProfile([
        [0, -0.011 * S], [0.009 * S, -0.011 * S], [0.011 * S, -0.004 * S],
        [0.0085 * S, 0], [0.011 * S, 0.004 * S], [0.009 * S, 0.011 * S], [0, 0.011 * S]
    ], 10);
    const lanyardBead = makeMesh('lanyard_bead', beadGeo, matHardware);
    lanyardBead.position.set(lx - 0.044 * S, ly - 0.046 * S, lz - 0.002 * S);
    lanyardBead.rotation.z = 0.58;
    packSwayPivot.add(lanyardBead);

    // --- 8. Structure Toggle: Asymmetric Side Ferrocerium Fire-Starter Module ---
    if (hasFerroRod) {
        const fTopSp = evalSpine(0.24);
        const fBotSp = evalSpine(0.68);
        const fMidSp = evalSpine(0.46);
        const ferroOffset = L.bellyHalfW + 0.024 * S;
        const fx = fMidSp.x + fMidSp.nx * ferroOffset;
        const fy = fMidSp.y + fMidSp.ny * ferroOffset;
        const ferroAngle = Math.atan2(fBotSp.x - fTopSp.x, -(fBotSp.y - fTopSp.y));

        const ferroRodGeo = makeLatheProfile([
            [0, -0.056 * S], [L.rFerro * 0.85, -0.056 * S], [L.rFerro, -0.050 * S],
            [L.rFerro, 0.042 * S], [0, 0.042 * S]
        ], 12);
        const ferroRod = markNamedPart(makeMesh('ferro_rod_shaft', ferroRodGeo, matCavity));
        ferroRod.position.set(fx, fy, L.sheathLocalZ);
        ferroRod.rotation.z = ferroAngle;
        packSwayPivot.add(ferroRod);

        const handleGeo = makeLatheProfile([
            [0, 0.036 * S], [L.rFerro * 1.48, 0.036 * S], [L.rFerro * 1.56, 0.044 * S],
            [L.rFerro * 1.56, 0.072 * S], [L.rFerro * 1.25, 0.078 * S], [0, 0.078 * S]
        ], 10);
        const ferroHandle = markNamedPart(makeMesh('ferro_handle_cap', handleGeo, matHardware));
        ferroHandle.position.set(fx, fy, L.sheathLocalZ);
        ferroHandle.rotation.z = ferroAngle;
        packSwayPivot.add(ferroHandle);

        for (const [ci, ct] of [0.30, 0.60].entries()) {
            const csp = evalSpine(ct);
            const clampMesh = makeMesh(`ferro_clamp_${ci === 0 ? 'top' : 'bot'}`, makeRoundedBox(0.030 * S, 0.018 * S, 0.024 * S, 0.005 * S, 2, 2.3), matTrim);
            clampMesh.position.set(csp.x + csp.nx * (ferroOffset - 0.008 * S), csp.y + csp.ny * (ferroOffset - 0.008 * S), L.sheathLocalZ);
            clampMesh.rotation.z = ferroAngle;
            packSwayPivot.add(clampMesh);
        }

        const shockPts = [
            [fTopSp.x + fTopSp.nx * (L.bellyHalfW + 0.010 * S), fTopSp.y + fTopSp.ny * (L.bellyHalfW + 0.010 * S), L.sheathLocalZ],
            [fx - Math.sin(ferroAngle) * 0.076 * S, fy + Math.cos(ferroAngle) * 0.076 * S, L.sheathLocalZ + 0.012 * S],
            [fTopSp.x + fTopSp.nx * (L.bellyHalfW + 0.010 * S), fTopSp.y + fTopSp.ny * (L.bellyHalfW + 0.010 * S), L.sheathLocalZ - 0.008 * S]
        ];
        packSwayPivot.add(makeMesh('ferro_shock_cord', makeTaperedTube(shockPts, 0.0032 * S, 12, 6), matCord));
    }

    // --- 9. Sockets & Analytical Colliders ---
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'ammo_quiver' });
    addSocket('blade_draw', packSwayPivot, [topSp.x, topSp.y + 0.018 * S, L.sheathLocalZ], [0, 0, throatAngle], { accepts: ['weapon_melee'] });

    addAutoCollider([mountBackplate, clipArm], { name: 'col_sheath_mount', type: 'box', parentNode: animGroup, pad: 0.008 * S, layer: 'equipment' });
    addAutoCollider([sheathShell, sheathFlange, tipBumper], { name: 'col_sheath_body', type: 'box', parentNode: packSwayPivot, pad: 0.010 * S, layer: 'equipment' });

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