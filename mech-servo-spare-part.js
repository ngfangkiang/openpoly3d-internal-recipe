// Asset: mech_servo_spare_part | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Role: Sci-Fi Mech Hydraulic Servo Core & Replacement Actuator Pickup (handheld_showcase)
// Features: Armored G2 Housing, Spinning Energy Core, Top Drive Cog, Hydraulic Damper, Decals & Roll-Cage

export const meta = {
    id: 'mech_servo_spare_part',
    name: 'Mech Servo Spare Part',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.30,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['collectible_pickup', 'mech_repair_part', 'crafting_component'],
    sceneTags: ['mech', 'spare_part', 'servo', 'actuator', 'scifi', 'loot', 'pickup', 'repair', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'hazard_yellow',
            options: ['hazard_yellow', 'tactical_olive', 'ace_crimson', 'titanium_white']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyHeight: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.42, step: 0.04 },
        hasRollCage: { type: 'boolean', group: 'structure', default: true },
        hasTwinConduits: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Industrial Hazard Servo',
            values: {
                colorway: 'hazard_yellow', accentColor: '', bodyHeight: 0.34,
                hasRollCage: true, hasTwinConduits: true, nightMode: false, scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact Field Core',
            values: {
                colorway: 'tactical_olive', accentColor: '', bodyHeight: 0.26,
                hasRollCage: false, hasTwinConduits: false, nightMode: false, scale: 0.80
            }
        },
        grand_max: {
            label: 'Heavy Titan Actuator',
            values: {
                colorway: 'ace_crimson', accentColor: '', bodyHeight: 0.42,
                hasRollCage: true, hasTwinConduits: true, nightMode: false, scale: 1.22
            }
        },
        night_or_state: {
            label: 'Overcharged Night Core',
            values: {
                colorway: 'titanium_white', accentColor: '#00E5FF', bodyHeight: 0.34,
                hasRollCage: true, hasTwinConduits: false, nightMode: true, scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Stripped Ace Module',
            values: {
                colorway: 'ace_crimson', accentColor: '#FF9E2C', bodyHeight: 0.30,
                hasRollCage: false, hasTwinConduits: true, nightMode: false, scale: 1.05
            }
        }
    },
    relatedAssets: [
        'mech_fusion_battery_cell',
        'mech_hydraulic_arm_joint',
        'industrial_mech_repair_bay',
        'scifi_tool_crate'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        makeCogPoints, makeRecessedPanel, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'tactical_olive', 'ace_crimson', 'titanium_white'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyHeight = clamp(options.bodyHeight, 0.26, 0.42, 0.34);
    const hasRollCage = options.hasRollCage !== undefined ? Boolean(options.hasRollCage) : true;
    const hasTwinConduits = options.hasTwinConduits !== undefined ? Boolean(options.hasTwinConduits) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyHeight, hasRollCage, hasTwinConduits, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        hazard_yellow: { armor: '#E5A926', frame: '#3A414A', brass: '#D4A24C', core: '#00E5FF', stripe: '#2E333B' },
        tactical_olive: { armor: '#4E6B4B', frame: '#343B42', brass: '#C99B48', core: '#FF9E2C', stripe: '#2B3036' },
        ace_crimson: { armor: '#C93B4B', frame: '#383E48', brass: '#DFB054', core: '#00E5FF', stripe: '#252A32' },
        titanium_white: { armor: '#DCE4EC', frame: '#444C58', brass: '#D4A24C', core: '#2F81F7', stripe: '#2F6FD6' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const coreHex = resolveHex(accentColor, pal.core);

    const baseH = 0.044 * S;
    const bodyH = bodyHeight * S;
    const bodyW = 0.26 * S;
    const bodyD = 0.21 * S;
    const bodyCenterY = baseH - 0.008 * S + bodyH * 0.5;
    const topCapY = baseH - 0.008 * S + bodyH;

    const L = strictLayout({
        S,
        baseW: 0.32 * S,
        baseH,
        baseD: 0.26 * S,
        bodyW,
        bodyH,
        bodyD,
        bodyCenterY,
        topCapW: 0.23 * S,
        topCapH: 0.030 * S,
        topCapD: 0.185 * S,
        topCapY,
        bayW: 0.155 * S,
        bayH: Math.min(bodyH * 0.50, 0.175 * S),
        bayD: 0.052 * S,
        bayRecess: 0.030 * S,
        bayY: bodyCenterY - 0.018 * S,
        rCore: 0.014 * S,
        rGearOuter: 0.068 * S,
        rGearInner: 0.050 * S,
        rHub: 0.034 * S,
        rPistonCyl: 0.034 * S,
        rPistonRod: 0.014 * S,
        rConduit: 0.011 * S,
        rGauge: 0.030 * S,
        rBolt: 0.011 * S,
        cageTopY: topCapY + 0.125 * S
    });

    const matArmor = makeMat('mat_mech_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.28,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matFrame = makeMat('mat_mech_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.54, metalness: 0.42, hdrMetalness: 0.72,
        microKind: 'metal', weathering: 'subtle'
    });
    const matRubber = makeMat('mat_mech_rubber', 'secondary_trim', {
        color: '#2B3038', roughness: 0.86, metalness: 0.02,
        microKind: 'rubber'
    });
    const matSteel = makeMat('mat_mech_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_mech_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal'
    });
    const matGlass = makeMat('mat_mech_glass', 'glass_clear', {
        color: '#C8ECFF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });
    const matCore = makeMat('mat_mech_core', 'emissive_core', {
        color: coreHex, roughness: 0.16, metalness: 0.08,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.50 : 0.42,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.42,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('mat_mech_badge_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#252A32';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#E5A926';
        for (let x = -h; x < w + h; x += 48) {
            ctx.beginPath();
            ctx.moveTo(x, 8);
            ctx.lineTo(x + 22, 8);
            ctx.lineTo(x - 10, h - 8);
            ctx.lineTo(x - 32, h - 8);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1E232A';
        ctx.fillRect(w * 0.24, 16, w * 0.52, h - 32);
        ctx.strokeStyle = '#DCE4EC';
        ctx.lineWidth = 4;
        ctx.strokeRect(w * 0.24, 16, w * 0.52, h - 32);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 46px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MK-IV SERVO', w * 0.5, h * 0.52, w * 0.46);
    }, { width: 512, height: 128, roughness: 0.42, metalness: 0.10, transparent: true });

    const matTelemetryDecal = makeCanvasDecal('mat_mech_telemetry_decal', (ctx, w, h) => {
        ctx.fillStyle = '#141B24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('ACTUATOR BUS', 28, 52, w - 56);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('TORQUE: 94.8%', 28, 102, w - 56);
        for (let i = 0; i < 6; i++) {
            const bh = 28 + ((i * 19) % 58);
            ctx.fillStyle = i >= 4 ? '#FF9E2C' : '#00E5FF';
            ctx.fillRect(30 + i * 74, h - 28 - bh, 52, bh);
        }
    }, {
        width: 512, height: 256, roughness: 0.18, metalness: 0.08, transparent: false,
        emissive: '#00E5FF', dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.25,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.85
    });

    const matGaugeDecal = makeCanvasDecal('mat_mech_gauge_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#F2EFE6';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2E333B';
        ctx.lineWidth = 10;
        ctx.stroke();
        for (let i = 0; i <= 8; i++) {
            const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx.strokeStyle = i >= 6 ? '#C93B4B' : '#2E333B';
            ctx.lineWidth = i % 2 === 0 ? 8 : 4;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.68, cy + Math.sin(a) * r * 0.68);
            ctx.lineTo(cx + Math.cos(a) * r * 0.88, cy + Math.sin(a) * r * 0.88);
            ctx.stroke();
        }
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.52, cy - r * 0.36);
        ctx.stroke();
        ctx.fillStyle = '#2E333B';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.12, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + r * 0.48, r * 0.9);
    }, { width: 256, height: 256, roughness: 0.16, metalness: 0.05, transparent: true, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_mech_armor) matByName.mat_mech_armor.color.set(p.armor);
        if (matByName.mat_mech_frame) matByName.mat_mech_frame.color.set(p.frame);
        if (matByName.mat_mech_brass) matByName.mat_mech_brass.color.set(p.brass);
        if (matByName.mat_mech_core) {
            matByName.mat_mech_core.color.set(c);
            setDayEmissive(matByName.mat_mech_core, c, 0.42);
            setNightEmissive(matByName.mat_mech_core, c, 1.50);
        }
    });

    // 1. Primary Base Mounting Flange + Corner Rubber Isolation Pads
    const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.012 * S, 2, 2.5));
    const baseMesh = markNamedPart(makeMesh('servo_base_flange', baseGeo, matFrame));
    baseMesh.position.set(0, L.baseH * 0.5 + 0.008 * S, 0);
    animGroup.add(baseMesh);
    baseGeo.dispose();

    const footGeo = makeRoundedBox(0.068 * S, 0.016 * S, 0.060 * S, 0.005 * S, 1, 2.4);
    for (const [fi, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
        const foot = makeMesh(`servo_rubber_foot_${fi}`, footGeo, matRubber);
        foot.position.set(sx * (L.baseW * 0.36), 0.008 * S, sz * (L.baseD * 0.35));
        animGroup.add(foot);
    }
    footGeo.dispose();

    const flangeBoltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBolt, 0], [L.rBolt, 0.012 * S], [L.rBolt * 0.72, 0.016 * S], [0, 0.016 * S]
    ], 6));
    for (const [bi, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
        const bolt = makeMesh(`servo_flange_bolt_${bi}`, flangeBoltGeo, matSteel);
        bolt.position.set(sx * (L.baseW * 0.41), L.baseH + 0.006 * S, sz * (L.baseD * 0.39));
        animGroup.add(bolt);
    }
    flangeBoltGeo.dispose();

    // 2. Main Armored Servo Housing & Stepped Top Cap
    const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.022 * S, 2, 2.6, 0.94));
    const bodyMesh = markNamedPart(makeMesh('servo_armor_housing', bodyGeo, matArmor));
    bodyMesh.position.set(0, L.bodyCenterY, 0);
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    const waistBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.016 * S, 0.026 * S, L.bodyD + 0.014 * S, 0.008 * S, 2, 2.5));
    const waistBand = makeMesh('servo_waist_collar', waistBandGeo, matFrame);
    waistBand.position.set(0, L.baseH + 0.024 * S, 0);
    animGroup.add(waistBand);
    waistBandGeo.dispose();

    const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.topCapW, L.topCapH, L.topCapD, 0.012 * S, 2, 2.5));
    const topCapMesh = markNamedPart(makeMesh('servo_top_cap', topCapGeo, matFrame));
    topCapMesh.position.set(0, L.topCapY + L.topCapH * 0.5 - 0.006 * S, 0);
    animGroup.add(topCapMesh);
    topCapGeo.dispose();

    // 3. Front Recessed Energy Core Sight-Bay + Spinning Core Pivot
    const frontBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        L.bayW, L.bayH, L.bayD, 0.020 * S, L.bayRecess, 0.006 * S, { upAxis: '+z' }
    ));
    const frontBayZ = L.bodyD * 0.5 + L.bayD * 0.5 - 0.012 * S;
    const frontBayMesh = markNamedPart(makeMesh('servo_core_bay', frontBayGeo, matFrame));
    frontBayMesh.position.set(0, L.bayY, frontBayZ);
    animGroup.add(frontBayMesh);
    frontBayGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.bayY, frontBayZ + 0.002 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 24, spinAxis: 'y' }
    });

    const coreH = L.bayH - 0.048 * S;
    const coreGeo = makeLatheProfile([
        [0, -coreH * 0.5], [L.rCore * 0.82, -coreH * 0.5], [L.rCore * 1.15, -coreH * 0.25],
        [L.rCore * 0.90, 0], [L.rCore * 1.15, coreH * 0.25], [L.rCore * 0.82, coreH * 0.5], [0, coreH * 0.5]
    ], 12);
    corePivot.add(markNamedPart(makeMesh('servo_energy_core', coreGeo, matCore, false)));
    coreGeo.dispose();

    const coreRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCore * 0.95, -0.006 * S], [L.rCore * 1.38, -0.004 * S],
        [L.rCore * 1.38, 0.004 * S], [L.rCore * 0.95, 0.006 * S]
    ], 12));
    for (const [ri, ry] of [[1, -coreH * 0.34], [2, coreH * 0.34]]) {
        const ring = makeMesh(`servo_core_coil_${ri}`, coreRingGeo, matBrass);
        ring.position.set(0, ry, 0);
        corePivot.add(ring);
    }
    coreRingGeo.dispose();

    const sightGlassGeo = makeRoundedBox(L.bayW - 0.042 * S, L.bayH - 0.042 * S, 0.004 * S, 0.002 * S, 1, 2.2);
    const sightGlass = markNamedPart(makeMesh('servo_sight_glass', sightGlassGeo, matGlass, false));
    sightGlass.position.set(0, L.bayY, frontBayZ + L.bayD * 0.5 - 0.005 * S);
    animGroup.add(sightGlass);
    sightGlassGeo.dispose();

    // Front hazard serial badge mounted cleanly above the sight bay
    mountSurfaceDecal('mech_hazard_badge', bodyMesh, matBadgeDecal, [L.bodyW * 0.58, 0.044 * S], {
        face: '+z', shape: 'rect', surfaceOffset: 0.005, conformToSurface: 'auto',
        offsetUV: [0, L.bodyH * 0.34]
    });

    // 4. Top Rotary Drive Coupling & Cogwheel (rotor_pivot)
    const rotorY = L.topCapY + L.topCapH - 0.008 * S;
    const rotorPivot = mountPivotAtLocal('rotor_pivot', animGroup, [0, rotorY, 0], {
        role: 'servo_shaft',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y' }
    });

    const cogPts = makeCogPoints(10, L.rGearOuter, L.rGearInner, 0.44);
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.022 * S, 0.004 * S, { axis: 'y', bevelSegments: 2 }));
    const cogMesh = markNamedPart(makeMesh('servo_drive_cog', cogGeo, matSteel));
    cogMesh.position.set(0, 0.011 * S, 0);
    rotorPivot.add(cogMesh);
    cogGeo.dispose();

    const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rHub * 1.18, 0], [L.rHub * 1.18, 0.024 * S],
        [L.rHub, 0.030 * S], [L.rHub, 0.056 * S], [L.rHub * 0.72, 0.066 * S], [0, 0.066 * S]
    ], 14));
    rotorPivot.add(markNamedPart(makeMesh('servo_drive_hub', hubGeo, matBrass)));
    hubGeo.dispose();

    const splineCapGeo = makeLatheProfile([
        [0, 0.062 * S], [L.rHub * 0.45, 0.062 * S], [L.rHub * 0.45, 0.074 * S], [0, 0.076 * S]
    ], 10);
    rotorPivot.add(makeMesh('servo_drive_core_led', splineCapGeo, matCore, false));
    splineCapGeo.dispose();

    // 5. Left Side (+X) Asymmetric Hydraulic Damper Cylinder & Piston Assembly
    const cylX = L.bodyW * 0.5 + L.rPistonCyl * 0.85;
    const cylBotY = L.baseH + 0.045 * S;
    const cylTopY = L.topCapY - 0.032 * S;
    const cylLen = Math.max(0.11 * S, (cylTopY - cylBotY) * 0.62);

    const damperGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPistonCyl * 0.88, 0], [L.rPistonCyl, 0.014 * S],
        [L.rPistonCyl, cylLen - 0.014 * S], [L.rPistonCyl * 1.12, cylLen - 0.008 * S],
        [L.rPistonCyl * 1.12, cylLen + 0.008 * S], [L.rPistonCyl * 0.76, cylLen + 0.014 * S], [0, cylLen + 0.014 * S]
    ], 14));
    const damperMesh = markNamedPart(makeMesh('servo_hydraulic_cylinder', damperGeo, matFrame));
    damperMesh.position.set(cylX, cylBotY, 0.012 * S);
    animGroup.add(damperMesh);
    damperGeo.dispose();

    const rodGeo = makeLatheProfile([
        [0, 0], [L.rPistonRod, 0], [L.rPistonRod, cylTopY - (cylBotY + cylLen) + 0.012 * S], [0, cylTopY - (cylBotY + cylLen) + 0.012 * S]
    ], 10);
    const rodMesh = markNamedPart(makeMesh('servo_piston_rod', rodGeo, matSteel));
    rodMesh.position.set(cylX, cylBotY + cylLen, 0.012 * S);
    animGroup.add(rodMesh);
    rodGeo.dispose();

    const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.026 * S, 0.044 * S, 0.006 * S, 1, 2.4));
    for (const [ci, cy] of [[1, cylBotY + 0.012 * S], [2, cylTopY + 0.004 * S]]) {
        const clevis = makeMesh(`servo_damper_bracket_${ci}`, clevisGeo, matBrass);
        clevis.position.set(L.bodyW * 0.5 + 0.016 * S, cy, 0.012 * S);
        animGroup.add(clevis);
    }
    clevisGeo.dispose();

    // 6. Right Side (-X) Telemetry Screen, Quick-Release Latch & Cooling Fins
    mountSurfaceDecal('mech_telemetry_decal', bodyMesh, matTelemetryDecal, [L.bodyD * 0.58, L.bodyH * 0.34], {
        face: '-x', shape: 'rect', surfaceOffset: 0.005, conformToSurface: 'auto',
        offsetUV: [0, L.bodyH * 0.14]
    });

    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.068 * S, 0.042 * S, 0.006 * S, 1, 2.4));
    const latchMesh = markNamedPart(makeMesh('servo_side_latch', latchGeo, matBrass));
    latchMesh.position.set(-(L.bodyW * 0.5 + 0.006 * S), L.bodyCenterY - L.bodyH * 0.22, 0.022 * S);
    animGroup.add(latchMesh);
    latchGeo.dispose();

    const sideFinGeo = makeRoundedBox(0.018 * S, 0.012 * S, 0.068 * S, 0.003 * S, 1, 2.2);
    for (let i = 0; i < 3; i++) {
        const fin = makeMesh(`servo_side_louver_${i + 1}`, sideFinGeo, matFrame);
        fin.position.set(-(L.bodyW * 0.5 + 0.003 * S), L.bodyCenterY - L.bodyH * 0.16 - i * 0.022 * S, -0.046 * S);
        animGroup.add(fin);
    }
    sideFinGeo.dispose();

    // 7. Back (-Z) Recessed Heat-Sink Vent Bay & Analog Pressure Gauge
    const backBayW = 0.165 * S;
    const backBayH = Math.min(L.bodyH * 0.44, 0.145 * S);
    const backBayD = 0.036 * S;
    const backBayZ = -(L.bodyD * 0.5 + backBayD * 0.5 - 0.010 * S);

    const backBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        backBayW, backBayH, backBayD, 0.018 * S, 0.018 * S, 0.005 * S, { upAxis: '-z' }
    ));
    const backBayMesh = markNamedPart(makeMesh('servo_rear_heatsink_bay', backBayGeo, matFrame));
    backBayMesh.position.set(-0.020 * S, L.bodyCenterY - 0.020 * S, backBayZ);
    animGroup.add(backBayMesh);
    backBayGeo.dispose();

    const heatFinGeo = makeRoundedBox(backBayW - 0.044 * S, 0.010 * S, 0.018 * S, 0.002 * S, 1, 2.2);
    for (let i = 0; i < 4; i++) {
        const fy = (L.bodyCenterY - 0.020 * S) - backBayH * 0.27 + i * (backBayH * 0.18);
        const hFin = makeMesh(`servo_heatsink_fin_${i + 1}`, heatFinGeo, matBrass);
        hFin.position.set(-0.020 * S, fy, backBayZ - 0.004 * S);
        animGroup.add(hFin);
    }
    heatFinGeo.dispose();

    const gaugeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge * 1.06, 0.010 * S],
        [L.rGauge * 1.06, 0.024 * S], [L.rGauge * 0.92, 0.028 * S], [0, 0.028 * S]
    ], 16));
    const gaugeMesh = markNamedPart(makeMesh('servo_pressure_gauge', gaugeGeo, matSteel));
    gaugeMesh.rotation.x = -Math.PI * 0.5;
    gaugeMesh.position.set(L.bodyW * 0.26, L.bodyCenterY + L.bodyH * 0.26, -(L.bodyD * 0.5 - 0.006 * S));
    animGroup.add(gaugeMesh);
    gaugeGeo.dispose();

    mountSurfaceDecal('mech_gauge_dial', gaugeMesh, matGaugeDecal, [L.rGauge * 1.65, L.rGauge * 1.65], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0035, conformToSurface: false
    });

    // 8. Structure Knob A: Protective Tubular Roll-Cage & Carry Handle
    if (hasRollCage) {
        const cageHalfW = L.bodyW * 0.5 + 0.022 * S;
        const cageZ = L.bodyD * 0.42;
        const rBar = 0.012 * S;
        for (const [si, sgn] of [[1, 1], [2, -1]]) {
            const archPts = [
                [sgn * cageHalfW, L.baseH + 0.006 * S, cageZ],
                [sgn * (cageHalfW + 0.006 * S), L.bodyCenterY, cageZ * 0.92],
                [sgn * (cageHalfW * 0.88), L.topCapY + 0.042 * S, cageZ * 0.72],
                [sgn * (cageHalfW * 0.68), L.cageTopY, 0],
                [sgn * (cageHalfW * 0.88), L.topCapY + 0.042 * S, -cageZ * 0.72],
                [sgn * (cageHalfW + 0.006 * S), L.bodyCenterY, -cageZ * 0.92],
                [sgn * cageHalfW, L.baseH + 0.006 * S, -cageZ]
            ];
            const archGeo = makeTaperedTube(archPts, rBar, 16, 8, { profile: 'round' });
            animGroup.add(markNamedPart(makeMesh(`servo_rollcage_arch_${si}`, archGeo, matFrame)));
            archGeo.dispose();
        }
        makeStrutBetween(
            'servo_carry_handle_bar',
            [cageHalfW * 0.68, L.cageTopY, 0],
            [-cageHalfW * 0.68, L.cageTopY, 0],
            0.014 * S, matSteel, { embed: 0.012 * S, radialSeg: 10, parent: animGroup }
        );
        const gripGeo = makeRoundedBox(cageHalfW * 0.85, 0.036 * S, 0.036 * S, 0.012 * S, 2, 2.4);
        const gripMesh = markNamedPart(makeMesh('servo_carry_grip', gripGeo, matRubber));
        gripMesh.position.set(0, L.cageTopY, 0);
        animGroup.add(gripMesh);
        gripGeo.dispose();
    }

    // 9. Structure Knob B: Twin Braided Hydraulic Conduits & Brass Fittings
    if (hasTwinConduits) {
        const portGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.018 * S, 0], [0.018 * S, 0.018 * S], [0.013 * S, 0.024 * S], [0, 0.024 * S]
        ], 6));
        for (const [ci, sgn] of [[1, 1], [2, -1]]) {
            const zOff = sgn > 0 ? -0.056 * S : 0.056 * S;
            const upperX = sgn * (L.topCapW * 0.46);
            const lowerX = sgn * (L.bodyW * 0.48);
            const upperY = L.topCapY + 0.008 * S;
            const lowerY = L.baseH + 0.058 * S;

            const hosePts = [
                [upperX - sgn * 0.010 * S, upperY, zOff],
                [upperX + sgn * 0.034 * S, upperY + 0.008 * S, zOff],
                [lowerX + sgn * 0.048 * S, (upperY + lowerY) * 0.52, zOff * 1.05],
                [lowerX + sgn * 0.032 * S, lowerY + 0.006 * S, zOff],
                [lowerX - sgn * 0.012 * S, lowerY, zOff]
            ];
            const hoseGeo = makeTaperedTube(hosePts, L.rConduit, 14, 8, { profile: 'round' });
            animGroup.add(markNamedPart(makeMesh(`servo_hydraulic_conduit_${ci}`, hoseGeo, matRubber)));
            hoseGeo.dispose();

            const portTop = makeMesh(`servo_conduit_port_top_${ci}`, portGeo, matBrass);
            portTop.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            portTop.position.set(upperX - sgn * 0.006 * S, upperY, zOff);
            animGroup.add(portTop);

            const portBot = makeMesh(`servo_conduit_port_bot_${ci}`, portGeo, matBrass);
            portBot.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            portBot.position.set(lowerX - sgn * 0.006 * S, lowerY, zOff);
            animGroup.add(portBot);
        }
        portGeo.dispose();
    }

    // 10. Sockets & Analytical Physics Collider
    addSocket('pickup_center', animGroup, [0, L.bodyCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('pipe_port_top', rotorPivot, [0, 0.072 * S, 0], [0, 0, 0], { provides: 'pipe_port' });
    addAutoCollider(animGroup, { name: 'col_mech_servo_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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