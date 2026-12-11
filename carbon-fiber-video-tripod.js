// Asset: carbon_fiber_video_tripod | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Twin-tube carbon fiber cinema tripod with 75mm bowl, telescoping column, fluid pan/tilt head, and optional field monitor arm.
export const meta = {
    id: 'carbon_fiber_video_tripod',
    name: 'Carbon Fiber Video Tripod',
    pack: 'creator_studio',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['camera_support', 'fluid_pan_tilt', 'telescoping_column', 'surface_placement'],
    sceneTags: ['tripod', 'carbon_fiber', 'video', 'cinema', 'camera_rig', 'creator_studio', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carbon_cinema', options: ['carbon_cinema', 'titanium_pro', 'stealth_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tripodHeight: { type: 'number', group: 'proportion', default: 1.45, min: 1.15, max: 1.70, step: 0.05 },
        rigSetup: { type: 'select', group: 'structure', default: 'full_cinema', options: ['full_cinema', 'spreader_only', 'minimal_travel'] },
        columnLift: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cinema Carbon Rig', values: { colorway: 'carbon_cinema', accentColor: '', tripodHeight: 1.45, rigSetup: 'full_cinema', columnLift: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Travel Tripod', values: { colorway: 'stealth_obsidian', accentColor: '', tripodHeight: 1.15, rigSetup: 'minimal_travel', columnLift: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Extended Titanium Rig', values: { colorway: 'titanium_pro', accentColor: '', tripodHeight: 1.70, rigSetup: 'full_cinema', columnLift: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Studio Shoot', values: { colorway: 'carbon_cinema', accentColor: '#00E5FF', tripodHeight: 1.40, rigSetup: 'full_cinema', columnLift: 0.5, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Studio Spreader', values: { colorway: 'titanium_pro', accentColor: '#FF9E2C', tripodHeight: 1.50, rigSetup: 'spreader_only', columnLift: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cinema_box_camera', 'studio_led_key_light', 'boom_condenser_mic_stand', 'director_field_monitor_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carbon_cinema', 'titanium_pro', 'stealth_obsidian'], 'carbon_cinema');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tripodHeight = clamp(options.tripodHeight, 1.15, 1.70, 1.45);
    const rigSetup = pick(options.rigSetup, ['full_cinema', 'spreader_only', 'minimal_travel'], 'full_cinema');
    const columnLift = clamp(options.columnLift, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tripodHeight, rigSetup, columnLift, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        carbon_cinema: { carbon: '#272B33', metal: '#3B424E', accent: '#D63842', steel: '#C2CCD6', rubber: '#1D2026', glow: '#39FF88' },
        titanium_pro: { carbon: '#343A44', metal: '#768190', accent: '#E08E2B', steel: '#D8E0E8', rubber: '#22262E', glow: '#00E5FF' },
        stealth_obsidian: { carbon: '#1F2229', metal: '#2C313A', accent: '#2F88E8', steel: '#A8B3C0', rubber: '#17191E', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.carbon_cinema;
    const accentHex = resolveHex(accentColor, pal.accent);
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasSpreader = rigSetup === 'full_cinema' || rigSetup === 'spreader_only';
    const hasMonitorArm = rigSetup === 'full_cinema';

    const L = strictLayout({
        S,
        apexY: (tripodHeight - 0.22) * S,
        stanceR: (0.42 + (tripodHeight - 1.15) * 0.24) * S,
        rSpider: 0.068 * S,
        spiderH: 0.068 * S,
        rTubeUp: 0.0145 * S,
        rTubeLow: 0.0165 * S,
        twinSpread: 0.025 * S,
        rFoot: 0.032 * S,
        footH: 0.036 * S,
        midFrac: 0.48,
        rCol: 0.022 * S,
        colLen: 0.34 * S,
        colStroke: 0.24 * S,
        rPanBase: 0.056 * S,
        panBaseH: 0.044 * S,
        rDrum: 0.046 * S,
        drumW: 0.098 * S,
        qrBaseW: 0.108 * S,
        qrBaseH: 0.028 * S,
        qrBaseD: 0.145 * S,
        qrPlateW: 0.072 * S,
        qrPlateH: 0.018 * S,
        qrPlateD: 0.132 * S,
        rHandle: 0.011 * S,
        smooth: roleProfile.smoothness || 2.55
    });

    const matCarbon = makeMat('mat_tripod_carbon', 'primary_surface', {
        color: pal.carbon, roughness: 0.36, metalness: 0.18,
        clearcoat: 0.42, clearcoatRoughness: 0.22, microKind: 'carbon_weave', normalScale: 0.65
    });
    const matMetal = makeMat('mat_tripod_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matAccent = makeMat('mat_tripod_accent', 'secondary_trim', {
        color: accentHex, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.86
    });
    const matSteel = makeMat('mat_tripod_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_tripod_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip', normalScale: 0.80
    });
    const matGlass = makeMat('mat_tripod_glass', 'glass_clear', {
        color: '#9FE8FF', roughness: 0.08, metalness: 0.10, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_tripod_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matDialDecal = makeCanvasDecal('mat_tripod_dial_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.fillStyle = '#1C2028';
        ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#D8E0E8'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2); ctx.stroke();
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
            const r0 = i % 2 === 0 ? rad * 0.64 : rad * 0.74;
            ctx.strokeStyle = i === 0 ? '#E63946' : '#DCE4EC';
            ctx.lineWidth = i % 2 === 0 ? 5 : 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a) * rad * 0.86, cy + Math.sin(a) * rad * 0.86);
            ctx.stroke();
        }
        ctx.fillStyle = '#E63946';
        ctx.beginPath(); ctx.arc(cx, cy, rad * 0.26, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 34px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('CB-5', cx, cy + 2, rad * 0.9);
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.15 });

    const matRearScaleDecal = makeCanvasDecal('mat_tripod_rear_scale', (ctx, w, h) => {
        ctx.fillStyle = '#181C23';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6B7788'; ctx.lineWidth = 4;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#DCE4EC'; ctx.font = 'bold 26px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('FLUID DRAG 75MM', w * 0.5, h * 0.30, w - 36);
        for (let i = 0; i <= 10; i++) {
            const x = 36 + (i / 10) * (w - 72);
            ctx.fillStyle = i === 5 ? '#E63946' : '#B8C4D0';
            ctx.fillRect(x - 2, h * 0.54, 4, i % 2 === 0 ? 28 : 16);
        }
    }, { width: 256, height: 128, transparent: false, roughness: 0.38, metalness: 0.10 });

    const matMonitorDecal = makeCanvasDecal('mat_tripod_monitor_ui', (ctx, w, h) => {
        ctx.fillStyle = '#0D131C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#28364A'; ctx.lineWidth = 3;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = '#39FF88'; ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(w * 0.5 - 24, h * 0.5); ctx.lineTo(w * 0.5 + 24, h * 0.5);
        ctx.moveTo(w * 0.5, h * 0.5 - 24); ctx.lineTo(w * 0.5, h * 0.5 + 24);
        ctx.stroke();
        ctx.fillStyle = '#E63946';
        ctx.beginPath(); ctx.arc(44, 42, 10, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 24px monospace'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        ctx.fillText('REC 01:24:08:16', 64, 43, 250);
        ctx.fillStyle = '#00E5FF'; ctx.textAlign = 'right';
        ctx.fillText('4K 60P RAW', w - 30, 43, 180);
        for (let i = 0; i < 18; i++) {
            const bh = 18 + ((i * 37) % 44);
            ctx.fillStyle = i > 14 ? '#FF9E2C' : '#00E5FF';
            ctx.fillRect(34 + i * 16, h - 28 - bh, 10, bh);
        }
        ctx.fillStyle = '#B8C4D0'; ctx.font = 'bold 20px monospace'; ctx.textAlign = 'right';
        ctx.fillText('ISO 800  F2.8  5600K', w - 30, h - 40, 240);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.05,
        dayEmissive: '#35607A', dayEmissiveIntensity: 0.35, nightEmissive: '#8CE6FF', nightEmissiveIntensity: 1.15
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carbon_cinema;
        const acc = rHex(applied.accentColor, p.accent);
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tripod_carbon) matByName.mat_tripod_carbon.color.set(p.carbon);
        if (matByName.mat_tripod_metal) matByName.mat_tripod_metal.color.set(p.metal);
        if (matByName.mat_tripod_accent) matByName.mat_tripod_accent.color.set(acc);
        if (matByName.mat_tripod_steel) matByName.mat_tripod_steel.color.set(p.steel);
        if (matByName.mat_tripod_rubber) matByName.mat_tripod_rubber.color.set(p.rubber);
        if (matByName.mat_tripod_glow) {
            matByName.mat_tripod_glow.color.set(g);
            setDayEmissive(matByName.mat_tripod_glow, g, 0.28);
            setNightEmissive(matByName.mat_tripod_glow, g, 1.55);
        }
        if (matByName.mat_tripod_monitor_ui) {
            setDayEmissive(matByName.mat_tripod_monitor_ui, '#35607A', 0.35);
            setNightEmissive(matByName.mat_tripod_monitor_ui, '#8CE6FF', 1.15);
        }
    });

    // 1. 75mm Bowl Spider Apex & Counterweight Hook
    const spiderGeo = makeLatheProfile([
        [0, 0], [L.rSpider * 0.72, 0], [L.rSpider * 0.94, L.spiderH * 0.24],
        [L.rSpider, L.spiderH * 0.65], [L.rSpider * 0.90, L.spiderH], [0, L.spiderH]
    ], 18);
    const spiderMesh = markNamedPart(makeMesh('tripod_spider_hub', spiderGeo, matMetal));
    spiderMesh.position.set(0, L.apexY - L.spiderH * 0.5, 0);
    animGroup.add(spiderMesh);
    spiderGeo.dispose();

    const bowlRingGeo = makeLatheProfile([
        [0, 0], [L.rSpider * 0.78, 0], [L.rSpider * 0.84, 0.012 * S], [L.rSpider * 0.74, 0.022 * S], [0, 0.022 * S]
    ], 16);
    const bowlRing = makeMesh('tripod_bowl_ring', bowlRingGeo, matAccent);
    bowlRing.position.set(0, L.apexY + L.spiderH * 0.5 - 0.004 * S, 0);
    animGroup.add(bowlRing);
    bowlRingGeo.dispose();

    const tieShaftGeo = makeLatheProfile([
        [0, 0], [0.012 * S, 0], [0.016 * S, 0.036 * S], [0.022 * S, 0.082 * S], [0, 0.082 * S]
    ], 12);
    const tieShaft = makeMesh('tripod_tie_down_shaft', tieShaftGeo, matMetal);
    tieShaft.position.set(0, L.apexY - L.spiderH * 0.5 - 0.076 * S, 0);
    animGroup.add(tieShaft);
    tieShaftGeo.dispose();

    const hookPts = [
        [0, L.apexY - L.spiderH * 0.5 - 0.072 * S, 0],
        [0, L.apexY - L.spiderH * 0.5 - 0.105 * S, 0.012 * S],
        [0, L.apexY - L.spiderH * 0.5 - 0.118 * S, 0.0],
        [0, L.apexY - L.spiderH * 0.5 - 0.102 * S, -0.014 * S]
    ];
    const hookMesh = makeMesh('tripod_weight_hook', makeTaperedTube(hookPts, 0.0055 * S, 12, 8, { capEnds: true }), matSteel);
    animGroup.add(hookMesh);

    // 2. Three Twin-Tube Carbon Fiber Legs, Flip Locks, Feet & Optional Mid-Spreader
    const legAngles = [0, (2 * Math.PI) / 3, -(2 * Math.PI) / 3];
    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot, 0], [L.rFoot * 0.96, L.footH * 0.45],
        [L.rFoot * 0.68, L.footH], [0, L.footH]
    ], 14);
    const footCollarGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 0.66, 0], [L.rFoot * 0.66, 0.016 * S], [0, 0.016 * S]
    ], 12);
    const midY = L.apexY * L.midFrac;
    const midJointPoints = [];

    for (let i = 0; i < 3; i++) {
        const ang = legAngles[i];
        const tag = i === 0 ? 'f' : (i === 1 ? 'bl' : 'br');
        const dx = Math.sin(ang), dz = Math.cos(ang);
        const tx = Math.cos(ang), tz = -Math.sin(ang);

        const topR = L.rSpider * 0.94;
        const topC = [dx * topR, L.apexY, dz * topR];
        const botC = [dx * L.stanceR, L.footH * 0.72, dz * L.stanceR];
        const midR = topR + (L.stanceR - topR) * (1 - L.midFrac);
        const midC = [dx * midR, midY, dz * midR];
        midJointPoints.push({ midC, dx, dz, ang, tag });

        const clevis = markNamedPart(makeMesh(`tripod_leg_clevis_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.048 * S, 0.010 * S, 2, L.smooth)), matMetal));
        clevis.position.set(topC[0], topC[1], topC[2]);
        clevis.rotation.y = ang;
        animGroup.add(clevis);

        const pivotBolt = makeMesh(`tripod_clevis_bolt_${tag}`, makeRoundedBox(0.076 * S, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.5), matAccent);
        pivotBolt.position.set(topC[0], topC[1], topC[2]);
        pivotBolt.rotation.y = ang;
        animGroup.add(pivotBolt);

        for (const sideSgn of [-1, 1]) {
            const sub = sideSgn > 0 ? 'a' : 'b';
            const pA = [topC[0] + tx * sideSgn * L.twinSpread, topC[1] - 0.012 * S, topC[2] + tz * sideSgn * L.twinSpread];
            const pB = [midC[0] + tx * sideSgn * (L.twinSpread * 0.88), midC[1], midC[2] + tz * sideSgn * (L.twinSpread * 0.88)];
            makeStrutBetween(`tripod_upper_tube_${tag}_${sub}`, pA, pB, L.rTubeUp, matCarbon, { parent: animGroup, embed: 0.018 * S, radialSeg: 12 });
        }

        const clampBlock = markNamedPart(makeMesh(`tripod_mid_clamp_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.054 * S, 0.042 * S, 0.010 * S, 2, L.smooth)), matMetal));
        clampBlock.position.set(midC[0], midC[1], midC[2]);
        clampBlock.rotation.y = ang;
        animGroup.add(clampBlock);

        const flipLever = makeMesh(`tripod_flip_lever_${tag}`, makeRoundedBox(0.022 * S, 0.046 * S, 0.018 * S, 0.006 * S, 1, 2.5), matAccent);
        flipLever.position.set(midC[0] + dx * 0.024 * S, midC[1] - 0.006 * S, midC[2] + dz * 0.024 * S);
        flipLever.rotation.y = ang;
        animGroup.add(flipLever);

        makeStrutBetween(`tripod_lower_tube_${tag}`, midC, botC, [L.rTubeLow, L.rTubeLow * 0.86], matCarbon, { parent: animGroup, embed: 0.018 * S, radialSeg: 12 });

        const lowerCollarY = L.footH + (midY - L.footH) * 0.42;
        const lowerCollarR = L.stanceR - (L.stanceR - midR) * 0.42;
        const lowerClamp = makeMesh(`tripod_lower_lock_${tag}`, makeRoundedBox(0.044 * S, 0.042 * S, 0.044 * S, 0.010 * S, 2, 2.5), matRubber);
        lowerClamp.position.set(dx * lowerCollarR, lowerCollarY, dz * lowerCollarR);
        lowerClamp.rotation.y = ang;
        animGroup.add(lowerClamp);

        const foot = markNamedPart(makeMesh(`tripod_foot_${tag}`, footGeo, matRubber));
        foot.position.set(dx * L.stanceR, 0, dz * L.stanceR);
        const fCollar = makeMesh(`tripod_foot_collar_${tag}`, footCollarGeo, matSteel);
        fCollar.position.set(dx * L.stanceR, L.footH - 0.004 * S, dz * L.stanceR);
        animGroup.add(foot, fCollar);
    }
    footGeo.dispose(); footCollarGeo.dispose();

    if (hasSpreader) {
        const spY = midY - 0.028 * S;
        const spHubGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.044 * S, 0.016 * S], [0.044 * S, 0.036 * S], [0.034 * S, 0.048 * S], [0, 0.048 * S]
        ], 14);
        const spHub = markNamedPart(makeMesh('tripod_spreader_hub', spHubGeo, matMetal));
        spHub.position.set(0, spY - 0.024 * S, 0);
        const spCap = makeMesh('tripod_spreader_cap', makeRoundedBox(0.042 * S, 0.016 * S, 0.042 * S, 0.006 * S, 1, 2.5), matAccent);
        spCap.position.set(0, spY + 0.026 * S, 0);
        animGroup.add(spHub, spCap);
        spHubGeo.dispose();

        for (const item of midJointPoints) {
            const pA = [item.dx * 0.032 * S, spY, item.dz * 0.032 * S];
            const pB = [item.midC[0], item.midC[1] - 0.012 * S, item.midC[2]];
            makeStrutBetween(`tripod_spreader_arm_${item.tag}`, pA, pB, 0.010 * S, matMetal, { parent: animGroup, embed: 0.015 * S, radialSeg: 10 });
            const lockM = makeMesh(`tripod_spreader_ring_${item.tag}`, makeRoundedBox(0.028 * S, 0.026 * S, 0.034 * S, 0.006 * S, 1, 2.5), matRubber);
            lockM.position.set((pA[0] + pB[0]) * 0.5, (pA[1] + pB[1]) * 0.5, (pA[2] + pB[2]) * 0.5);
            lockM.rotation.y = item.ang;
            animGroup.add(lockM);
        }
    }

    // 3. Telescoping Center Column (Prismatic Slide) & Fluid Pan/Tilt Head
    const colBaseY = L.apexY + L.spiderH * 0.5;
    const colPivot = markNamedPart(mountPivotAtLocal('column_lift_pivot', animGroup, [0, colBaseY, 0], {
        role: 'column_slide', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.colStroke] }, defaultOpenRatio: columnLift
    }));
    const colOff = makeOffsetGroup(colPivot, 'column_lift_offset', { pos: [0, columnLift * L.colStroke, 0] });

    const colTubeGeo = makeLatheProfile([
        [0, -L.colLen * 0.72], [L.rCol, -L.colLen * 0.72], [L.rCol, 0.055 * S], [0, 0.055 * S]
    ], 16);
    const colTube = markNamedPart(makeMesh('tripod_center_column', colTubeGeo, matCarbon));
    colOff.add(colTube);
    colTubeGeo.dispose();

    const colLockGeo = makeLatheProfile([
        [0, 0], [L.rCol * 1.48, 0], [L.rCol * 1.56, 0.014 * S], [L.rCol * 1.46, 0.032 * S], [0, 0.032 * S]
    ], 16);
    const colLock = makeMesh('tripod_column_lock_ring', colLockGeo, matRubber);
    colLock.position.set(0, colBaseY + 0.014 * S, 0);
    animGroup.add(colLock);
    colLockGeo.dispose();

    const headPanY = 0.052 * S;
    const headPanPivot = markNamedPart(mountPivotAtLocal('head_pan_pivot', colOff, [0, headPanY, 0], {
        role: 'pan_turret', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    const panBaseGeo = makeLatheProfile([
        [0, 0], [L.rPanBase * 0.92, 0], [L.rPanBase, L.panBaseH * 0.25],
        [L.rPanBase, L.panBaseH * 0.85], [L.rPanBase * 0.88, L.panBaseH], [0, L.panBaseH]
    ], 18);
    const panBase = markNamedPart(makeMesh('fluid_head_pan_base', panBaseGeo, matMetal));
    headPanPivot.add(panBase);
    panBaseGeo.dispose();

    const panRingGeo = makeLatheProfile([
        [0, 0], [L.rPanBase * 1.03, 0], [L.rPanBase * 1.03, 0.010 * S], [0, 0.010 * S]
    ], 18);
    const panRing = makeMesh('fluid_head_pan_ring', panRingGeo, matAccent);
    panRing.position.set(0, L.panBaseH * 0.18, 0);
    headPanPivot.add(panRing);
    panRingGeo.dispose();

    const panKnob = makeMesh('fluid_head_pan_knob', makeRoundedBox(0.022 * S, 0.022 * S, 0.028 * S, 0.006 * S, 1, 2.5), matRubber);
    panKnob.position.set(0, L.panBaseH * 0.54, L.rPanBase + 0.008 * S);
    headPanPivot.add(panKnob);

    const cheekH = 0.095 * S;
    const tiltPivotY = L.panBaseH + cheekH * 0.62;
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`fluid_head_cheek_${sx > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, cheekH, 0.088 * S, 0.008 * S, 2, L.smooth)), matMetal);
        cheek.position.set(sx * (L.drumW * 0.5 + 0.008 * S), L.panBaseH + cheekH * 0.45, 0);
        headPanPivot.add(cheek);
    }

    const rearBridge = makeMesh('fluid_head_rear_bridge', bakeConvexEdgeHighlight(makeRoundedBox(L.drumW + 0.022 * S, 0.048 * S, 0.026 * S, 0.006 * S, 2, L.smooth)), matMetal);
    rearBridge.position.set(0, L.panBaseH + 0.028 * S, -0.036 * S);
    headPanPivot.add(rearBridge);
    mountSurfaceDecal('fluid_head_rear_decal', rearBridge, matRearScaleDecal, [L.drumW * 0.88, 0.038 * S], { face: '-z', surfaceOffset: 0.004 * S });

    const levelBezel = makeMesh('fluid_head_level_bezel', makeRoundedBox(0.026 * S, 0.016 * S, 0.026 * S, 0.006 * S, 1, 2.5), matSteel);
    levelBezel.position.set(L.drumW * 0.34, L.panBaseH + 0.056 * S, -0.038 * S);
    const levelGlow = makeMesh('fluid_head_level_glow', new THREE.SphereGeometry(0.009 * S, 10, 8), matGlow, false);
    levelGlow.position.set(L.drumW * 0.34, L.panBaseH + 0.064 * S, -0.038 * S);
    const levelGlass = makeMesh('fluid_head_level_glass', new THREE.SphereGeometry(0.0115 * S, 10, 8), matGlass, false);
    levelGlass.position.set(L.drumW * 0.34, L.panBaseH + 0.064 * S, -0.038 * S);
    headPanPivot.add(levelBezel, levelGlow, levelGlass);

    // 4. Tilt Cradle, Counterbalance Drum, Quick-Release Plate & Pan Handle
    const tiltPreviewRad = columnLift > 0.3 ? -0.14 : 0.0;
    const headTiltPivot = markNamedPart(mountPivotAtLocal('head_tilt_pivot', headPanPivot, [0, tiltPivotY, 0], {
        role: 'tilt_cradle', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-70, 90] }
    }));
    const tiltOff = makeOffsetGroup(headTiltPivot, 'head_tilt_offset', { rot: [tiltPreviewRad, 0, 0] });

    const drumGeo = makeLatheProfile([
        [0, -L.drumW * 0.5], [L.rDrum, -L.drumW * 0.5], [L.rDrum, L.drumW * 0.5], [0, L.drumW * 0.5]
    ], 18);
    const tiltDrum = markNamedPart(makeMesh('fluid_head_tilt_drum', drumGeo, matMetal));
    tiltDrum.rotation.z = -Math.PI * 0.5;
    tiltOff.add(tiltDrum);
    drumGeo.dispose();

    mountSurfaceDecal('fluid_head_cb_dial', tiltDrum, matDialDecal, [L.rDrum * 1.66, L.rDrum * 1.66], { face: '+y', shape: 'circle', surfaceOffset: 0.004 * S });

    const tiltKnob = makeMesh('fluid_head_tilt_lock', makeRoundedBox(0.024 * S, 0.038 * S, 0.022 * S, 0.006 * S, 1, 2.5), matAccent);
    tiltKnob.position.set(L.drumW * 0.5 + 0.026 * S, -0.016 * S, 0.022 * S);
    tiltOff.add(tiltKnob);

    const qrBaseY = L.rDrum + L.qrBaseH * 0.5 - 0.006 * S;
    const qrBase = markNamedPart(makeMesh('fluid_head_qr_cradle', makeRecessedPanel(L.qrBaseW, L.qrBaseH, L.qrBaseD, 0.014 * S, L.qrBaseH * 0.55, 0.005 * S, { upAxis: '+y' }), matMetal));
    qrBase.position.set(0, qrBaseY, 0);
    tiltOff.add(qrBase);

    const qrPlateY = qrBaseY + L.qrBaseH * 0.5 + L.qrPlateH * 0.25;
    const qrPlate = markNamedPart(makeMesh('fluid_head_qr_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.qrPlateW, L.qrPlateH, L.qrPlateD, 0.005 * S, 2, L.smooth)), matMetal));
    qrPlate.position.set(0, qrPlateY, 0);
    tiltOff.add(qrPlate);

    const qrTopLocalY = qrPlateY + L.qrPlateH * 0.5;
    for (const sx of [-1, 1]) {
        const gripStrip = makeMesh(`qr_rubber_pad_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.016 * S, 0.005 * S, L.qrPlateD * 0.86, 0.002 * S, 1, 2.5), matRubber);
        gripStrip.position.set(sx * 0.020 * S, qrTopLocalY + 0.002 * S, 0);
        tiltOff.add(gripStrip);
    }
    for (const sz of [-0.028 * S, 0.028 * S]) {
        const stud = makeMesh(`qr_mount_stud_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.010 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.5), matSteel);
        stud.position.set(0, qrTopLocalY + 0.005 * S, sz);
        tiltOff.add(stud);
    }
    const qrLever = makeMesh('qr_release_lever', makeRoundedBox(0.032 * S, 0.012 * S, 0.036 * S, 0.004 * S, 1, 2.5), matAccent);
    qrLever.position.set(L.qrBaseW * 0.5 + 0.010 * S, qrBaseY, -0.028 * S);
    tiltOff.add(qrLever);

    const panHandlePivot = markNamedPart(mountPivotAtLocal('pan_handle_pivot', tiltOff, [-L.drumW * 0.5 - 0.020 * S, 0, -0.010 * S], {
        role: 'pan_bar', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-45, 45] }
    }));
    const rosette = makeMesh('pan_bar_rosette', makeRoundedBox(0.022 * S, 0.036 * S, 0.036 * S, 0.008 * S, 2, 2.5), matSteel);
    panHandlePivot.add(rosette);
    const armPts = [
        [0, 0, 0],
        [-0.022 * S, -0.018 * S, -0.095 * S],
        [-0.034 * S, -0.056 * S, -0.215 * S],
        [-0.038 * S, -0.095 * S, -0.340 * S]
    ];
    const panArm = makeMesh('pan_bar_arm', makeTaperedTube(armPts, L.rHandle, 14, 10, { capEnds: true }), matMetal);
    const gripPts = [
        [-0.034 * S, -0.062 * S, -0.230 * S],
        [-0.038 * S, -0.098 * S, -0.355 * S]
    ];
    const panGrip = makeMesh('pan_bar_grip', makeTaperedTube(gripPts, L.rHandle * 1.65, 10, 12, { capEnds: true }), matRubber);
    const gripCap = makeMesh('pan_bar_end_cap', new THREE.SphereGeometry(L.rHandle * 1.60, 10, 8), matAccent);
    gripCap.position.set(-0.038 * S, -0.098 * S, -0.355 * S);
    panHandlePivot.add(panArm, panGrip, gripCap);

    // 5. Optional Side Field Monitor Magic Arm (Hero Asymmetry)
    if (hasMonitorArm) {
        const bossPos = [L.rSpider * 0.96, L.apexY, 0];
        const elbowPos = [L.rSpider + 0.115 * S, L.apexY + 0.075 * S, 0.035 * S];
        const monPos = [L.rSpider + 0.165 * S, L.apexY + 0.185 * S, 0.055 * S];
        makeStrutBetween('monitor_arm_lower', bossPos, elbowPos, 0.009 * S, matMetal, { parent: animGroup, embed: 0.014 * S });
        makeStrutBetween('monitor_arm_upper', elbowPos, monPos, 0.0085 * S, matMetal, { parent: animGroup, embed: 0.014 * S });
        const elbowKnob = makeMesh('monitor_arm_elbow_knob', makeRoundedBox(0.034 * S, 0.034 * S, 0.034 * S, 0.010 * S, 2, 2.5), matAccent);
        elbowKnob.position.set(elbowPos[0], elbowPos[1], elbowPos[2]);
        animGroup.add(elbowKnob);

        const monBody = markNamedPart(makeMesh('field_monitor_body', makeRecessedPanel(0.155 * S, 0.098 * S, 0.028 * S, 0.010 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' }), matMetal));
        monBody.position.set(monPos[0], monPos[1], monPos[2]);
        monBody.rotation.y = -0.32;
        animGroup.add(monBody);

        mountSurfaceDecal('field_monitor_screen', monBody, matMonitorDecal, [0.132 * S, 0.074 * S], { face: '-z', insideRecess: true, recessDepth: 0.008 * S, surfaceOffset: 0.003 * S });

        const monTally = makeMesh('field_monitor_tally', makeRoundedBox(0.028 * S, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.5), matGlow, false);
        monTally.position.set(0, 0.052 * S, 0);
        monBody.add(monTally);
    }

    // 6. Standard Sockets & Colliders
    addSocket('tabletop_center', tiltOff, [0, qrTopLocalY + 0.002 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', tiltOff, [0, qrTopLocalY + 0.004 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [0, L.apexY - L.spiderH * 0.5 - 0.115 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('monitor_slot', animGroup, [L.rSpider + 0.012 * S, L.apexY, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_tripod_stance', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(headPanPivot, { name: 'col_fluid_head', type: 'box', parentNode: headPanPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}