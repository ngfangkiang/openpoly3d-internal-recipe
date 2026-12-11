// Asset: peq_laser_box_module | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Tactical rail-mounted AN/PEQ-15 laser & IR illuminator module with rotary dial, flip diffuser caps & pressure pad.

export const meta = {
    id: 'peq_laser_box_module',
    name: 'PEQ Laser Box Module',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'rail_attachment', 'laser_designator'],
    sceneTags: ['peq', 'laser', 'tactical', 'module', 'optic', 'rail', 'scifi_trooper', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fde_tan', options: ['fde_tan', 'tactical_black', 'ranger_od'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        hasDiffuserCaps: { type: 'boolean', group: 'structure', default: true },
        hasPressureSwitch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'FDE Tactical Standard',
            values: { colorway: 'fde_tan', accentColor: '', bodyLength: 1.0, hasDiffuserCaps: true, hasPressureSwitch: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Stripped Unit',
            values: { colorway: 'tactical_black', accentColor: '', bodyLength: 0.85, hasDiffuserCaps: false, hasPressureSwitch: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Ranger Full Kit',
            values: { colorway: 'ranger_od', accentColor: '', bodyLength: 1.15, hasDiffuserCaps: true, hasPressureSwitch: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Night Ops Active IR',
            values: { colorway: 'tactical_black', accentColor: '#00E5FF', bodyLength: 1.05, hasDiffuserCaps: true, hasPressureSwitch: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Lens Remote Kit',
            values: { colorway: 'fde_tan', accentColor: '#FF3B6B', bodyLength: 0.95, hasDiffuserCaps: false, hasPressureSwitch: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tactical_holo_optic', 'tactical_weapon_light', 'm4_carbine_rifle', 'tactical_ammo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        makeRecessedPanel, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fde_tan', 'tactical_black', 'ranger_od'], 'fde_tan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.85, 1.18, 1.0);
    const hasDiffuserCaps = options.hasDiffuserCaps !== undefined ? Boolean(options.hasDiffuserCaps) : true;
    const hasPressureSwitch = options.hasPressureSwitch !== undefined ? Boolean(options.hasPressureSwitch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hasDiffuserCaps, hasPressureSwitch, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        fde_tan: { body: '#C4A87E', bodyAlt: '#A88C64', metal: '#434B56', rubber: '#282D35', brass: '#D4A24C', accent: '#22FF66' },
        tactical_black: { body: '#3B424D', bodyAlt: '#2E343D', metal: '#535C68', rubber: '#22262C', brass: '#D4A24C', accent: '#FF3B5C' },
        ranger_od: { body: '#56644C', bodyAlt: '#45513D', metal: '#444C56', rubber: '#282C32', brass: '#CFA04A', accent: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.fde_tan;
    const laserHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S,
        railW: 0.104 * S,
        railH: 0.032 * S,
        railL: 0.245 * S * bodyLength,
        bodyW: 0.210 * S,
        bodyH: 0.088 * S,
        bodyL: 0.340 * S * bodyLength,
        bodyCenterY: (0.032 + 0.044 - 0.006) * S,
        bodyTopY: (0.032 + 0.088 - 0.006) * S,
        frontZ: 0.170 * S * bodyLength,
        rearZ: -0.170 * S * bodyLength,
        rBattery: 0.042 * S,
        battX: 0.098 * S,
        battY: (0.032 + 0.048) * S,
        battL: 0.275 * S * bodyLength,
        rIlluminator: 0.033 * S,
        illumX: -0.048 * S,
        illumY: (0.032 + 0.046) * S,
        illumLen: 0.052 * S,
        rLaser: 0.022 * S,
        laserX: 0.026 * S,
        laserY: (0.032 + 0.046) * S,
        laserLen: 0.044 * S,
        rDialBase: 0.040 * S,
        rDialKnob: 0.031 * S,
        dialX: -0.022 * S,
        dialZ: -0.072 * S * bodyLength,
        rTurret: 0.017 * S,
        rKnob: 0.023 * S,
        rScrew: 0.0075 * S,
        rPlug: 0.016 * S,
        rCable: 0.0085 * S,
        padW: 0.068 * S,
        padH: 0.026 * S,
        padL: 0.175 * S,
        padX: -0.195 * S,
        padZ: -0.030 * S * bodyLength
    });

    const matBody = makeMat('mat_peq_body', 'primary_surface', {
        color: pal.body, roughness: 0.72, metalness: 0.04,
        microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matBodyAlt = makeMat('mat_peq_body_alt', 'primary_surface', {
        color: pal.bodyAlt, roughness: 0.76, metalness: 0.04,
        microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matRubber = makeMat('mat_peq_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_peq_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.29, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'knurled_grip'
    });
    const matBrass = makeMat('mat_peq_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_peq_glass', 'glass_clear', {
        color: '#8CD8FF', roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
    });
    const matLaserCore = makeMat('mat_peq_emissive', 'emissive_core', {
        color: laserHex, roughness: 0.12, metalness: 0.06,
        emissive: laserHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: laserHex, dayEmissiveIntensity: 0.42,
        nightEmissive: laserHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matDecalWarning = makeCanvasDecal('mat_peq_warning_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F2C12E';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#181B20';
        ctx.lineWidth = 14;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#181B20';
        ctx.fillRect(18, 18, w - 36, 74);
        ctx.fillStyle = '#F2C12E';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DANGER · LASER', w * 0.5, 56, w - 72);
        ctx.fillStyle = '#181B20';
        ctx.beginPath();
        ctx.moveTo(w * 0.22, 112);
        ctx.lineTo(w * 0.10, 214);
        ctx.lineTo(w * 0.34, 214);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#F2C12E';
        ctx.beginPath();
        ctx.arc(w * 0.22, 180, 18, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#181B20';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('AN/PEQ-15', w * 0.40, 146, w * 0.52);
        ctx.font = 'bold 26px monospace';
        ctx.fillText('CLASS 3B IR', w * 0.40, 188, w * 0.52);
        ctx.font = '22px monospace';
        ctx.fillText('830nm / 635nm', w * 0.40, 222, w * 0.52);
    }, { width: 512, height: 256, roughness: 0.45, metalness: 0.04, transparent: true });

    const matDecalDial = makeCanvasDecal('mat_peq_dial_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOut = w * 0.46;
        ctx.fillStyle = '#242930';
        ctx.beginPath();
        ctx.arc(cx, cy, rOut, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#C9D2DC';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut - 6, 0, Math.PI * 2);
        ctx.stroke();
        const labels = ['OFF', 'AL', 'DL', 'AH', 'IH', 'DH'];
        ctx.fillStyle = '#EEF3F8';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (let i = 0; i < labels.length; i++) {
            const ang = -Math.PI * 0.5 + (i / labels.length) * Math.PI * 2;
            const lx = cx + Math.cos(ang) * (rOut * 0.72);
            const ly = cy + Math.sin(ang) * (rOut * 0.72);
            ctx.fillText(labels[i], lx, ly, 58);
        }
    }, { size: 256, roughness: 0.42, metalness: 0.05, transparent: true, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fde_tan;
        const g = rHex(applied.accentColor, p.accent);
        if (matByName.mat_peq_body) matByName.mat_peq_body.color.set(p.body);
        if (matByName.mat_peq_body_alt) matByName.mat_peq_body_alt.color.set(p.bodyAlt);
        if (matByName.mat_peq_metal) matByName.mat_peq_metal.color.set(p.metal);
        if (matByName.mat_peq_rubber) matByName.mat_peq_rubber.color.set(p.rubber);
        if (matByName.mat_peq_emissive) {
            matByName.mat_peq_emissive.color.set(g);
            setDayEmissive(matByName.mat_peq_emissive, g, 0.42);
            setNightEmissive(matByName.mat_peq_emissive, g, 1.65);
        }
    });

    const unitGroup = makeGroup('peq_unit_group');
    animGroup.add(unitGroup);

    // 1. Bottom Picatinny MIL-STD-1913 Rail Clamp Mount (grounded cleanly at y = 0)
    const railBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, L.railL, 0.006 * S, 2, 2.5));
    const railBase = markNamedPart(makeMesh('peq_rail_clamp_base', railBaseGeo, matMetal));
    railBase.position.set(0, L.railH * 0.5, -0.010 * S * bodyLength);
    unitGroup.add(railBase);
    railBaseGeo.dispose();

    const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.railH * 0.86, L.railL * 0.88, 0.004 * S, 2, 2.5));
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const jaw = makeMesh(`peq_rail_jaw_${side}`, jawGeo, matMetal);
        jaw.position.set(sgn * (L.railW * 0.5 + 0.004 * S), L.railH * 0.48, -0.010 * S * bodyLength);
        unitGroup.add(jaw);
    }
    jawGeo.dispose();

    const clampKnobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rKnob * 0.55, 0], [L.rKnob * 0.55, 0.014 * S],
        [L.rKnob, 0.016 * S], [L.rKnob, 0.036 * S], [L.rKnob * 0.86, 0.042 * S], [0, 0.042 * S]
    ], 14));
    const clampKnob = markNamedPart(makeMesh('peq_rail_thumb_screw', clampKnobGeo, matMetal));
    clampKnob.position.set(-L.railW * 0.5 - 0.004 * S, L.railH * 0.52, -0.015 * S * bodyLength);
    clampKnob.rotation.z = Math.PI * 0.5;
    unitGroup.add(clampKnob);
    clampKnobGeo.dispose();

    // 2. Main Sculpted Asymmetric Polymer Chassis
    const mainBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyL, 0.016 * S, 2, 2.45, 0.96));
    const mainBody = markNamedPart(makeMesh('peq_main_chassis', mainBodyGeo, matBody));
    mainBody.position.set(0, L.bodyCenterY, 0);
    unitGroup.add(mainBody);
    mainBodyGeo.dispose();

    // Upper stepped deck cowling for crisp Big-Medium-Small tiering
    const deckCapW = L.bodyW * 0.84;
    const deckCapH = 0.014 * S;
    const deckCapL = L.bodyL * 0.86;
    const deckCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(deckCapW, deckCapH, deckCapL, 0.005 * S, 2, 2.5));
    const deckCap = makeMesh('peq_top_deck_plate', deckCapGeo, matBodyAlt);
    deckCap.position.set(-0.006 * S, L.bodyTopY + deckCapH * 0.35, -0.006 * S * bodyLength);
    unitGroup.add(deckCap);
    deckCapGeo.dispose();

    // Angled front emitter nose shroud
    const noseShroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.78, L.bodyH * 0.80, 0.056 * S, 0.010 * S, 2, 2.5));
    const noseShroud = makeMesh('peq_front_emitter_shroud', noseShroudGeo, matBodyAlt);
    noseShroud.position.set(-0.012 * S, L.bodyCenterY + 0.002 * S, L.frontZ - 0.012 * S);
    unitGroup.add(noseShroud);
    noseShroudGeo.dispose();

    // 3. Left-Side (+X) Cylindrical CR123A Battery Housing & Knurled Front Cap
    const battBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBattery * 0.82, 0], [L.rBattery, 0.018 * S],
        [L.rBattery, L.battL - 0.020 * S], [L.rBattery * 0.90, L.battL], [0, L.battL]
    ], 16));
    const battBody = markNamedPart(makeMesh('peq_battery_tube', battBodyGeo, matBody));
    battBody.position.set(L.battX, L.battY, -L.battL * 0.54);
    battBody.rotation.x = Math.PI * 0.5;
    unitGroup.add(battBody);
    battBodyGeo.dispose();

    const battCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBattery * 0.86, 0], [L.rBattery * 0.96, 0.008 * S],
        [L.rBattery * 0.96, 0.032 * S], [L.rBattery * 0.82, 0.038 * S], [0, 0.038 * S]
    ], 14));
    const battCap = markNamedPart(makeMesh('peq_battery_cap', battCapGeo, matMetal));
    battCap.position.set(L.battX, L.battY, L.battL * 0.44);
    battCap.rotation.x = Math.PI * 0.5;
    unitGroup.add(battCap);
    battCapGeo.dispose();

    const battLanyardPts = [
        [L.battX + L.rBattery * 0.72, L.battY - 0.004 * S, L.battL * 0.44 + 0.020 * S],
        [L.battX + L.rBattery * 1.18, L.battY - 0.018 * S, L.battL * 0.44 - 0.008 * S],
        [L.battX + L.rBattery * 1.05, L.battY - 0.024 * S, L.battL * 0.44 - 0.056 * S],
        [L.battX + L.rBattery * 0.55, L.battY - 0.012 * S, L.battL * 0.44 - 0.072 * S]
    ];
    const battLanyardGeo = makeTaperedTube(battLanyardPts, 0.0045 * S, 12, 6, { profile: 'round' });
    unitGroup.add(makeMesh('peq_battery_lanyard', battLanyardGeo, matRubber));
    battLanyardGeo.dispose();

    // 4. Front Dual Emitter Bezels + Energy Core Pivot (IR Illuminator + Visible Aiming Laser)
    const corePivot = mountPivotAtLocal('core_pivot', unitGroup, [0, L.illumY, L.frontZ + 0.010 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });

    // 4A. Larger IR Illuminator Bezel (-X side)
    const illumBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rIlluminator * 1.08, 0], [L.rIlluminator * 1.08, L.illumLen * 0.45],
        [L.rIlluminator * 0.96, L.illumLen * 0.52], [L.rIlluminator * 0.96, L.illumLen],
        [L.rIlluminator * 0.74, L.illumLen], [L.rIlluminator * 0.74, L.illumLen * 0.58], [0, L.illumLen * 0.58]
    ], 16));
    const illumBezel = markNamedPart(makeMesh('peq_ir_illuminator_bezel', illumBezelGeo, matMetal));
    illumBezel.position.set(L.illumX, L.illumY, L.frontZ - 0.006 * S);
    illumBezel.rotation.x = Math.PI * 0.5;
    unitGroup.add(illumBezel);
    illumBezelGeo.dispose();

    const illumCoreGeo = makeLatheProfile([
        [0, 0], [L.rIlluminator * 0.68, 0], [L.rIlluminator * 0.68, 0.010 * S], [0, 0.014 * S]
    ], 14);
    const illumCore = makeMesh('peq_ir_diode_core', illumCoreGeo, matLaserCore, false);
    illumCore.position.set(L.illumX, 0, L.illumLen * 0.42);
    illumCore.rotation.x = Math.PI * 0.5;
    corePivot.add(illumCore);
    illumCoreGeo.dispose();

    const illumGlassGeo = makeLatheProfile([
        [0, 0], [L.rIlluminator * 0.72, 0], [L.rIlluminator * 0.72, 0.008 * S], [0, 0.012 * S]
    ], 14);
    const illumGlass = makeMesh('peq_ir_lens_glass', illumGlassGeo, matGlass, false);
    illumGlass.position.set(L.illumX, L.illumY, L.frontZ + L.illumLen * 0.72);
    illumGlass.rotation.x = Math.PI * 0.5;
    unitGroup.add(illumGlass);
    illumGlassGeo.dispose();

    // 4B. Smaller Visible / IR Aiming Laser Bezel (+X center-right)
    const laserBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rLaser * 1.12, 0], [L.rLaser * 1.12, L.laserLen * 0.50],
        [L.rLaser * 0.94, L.laserLen], [L.rLaser * 0.68, L.laserLen],
        [L.rLaser * 0.68, L.laserLen * 0.55], [0, L.laserLen * 0.55]
    ], 14));
    const laserBezel = markNamedPart(makeMesh('peq_aim_laser_bezel', laserBezelGeo, matMetal));
    laserBezel.position.set(L.laserX, L.laserY, L.frontZ - 0.006 * S);
    laserBezel.rotation.x = Math.PI * 0.5;
    unitGroup.add(laserBezel);
    laserBezelGeo.dispose();

    const laserCoreGeo = makeLatheProfile([
        [0, 0], [L.rLaser * 0.62, 0], [L.rLaser * 0.62, 0.009 * S], [0, 0.012 * S]
    ], 12);
    const laserCore = makeMesh('peq_aim_diode_core', laserCoreGeo, matLaserCore, false);
    laserCore.position.set(L.laserX, 0, L.laserLen * 0.36);
    laserCore.rotation.x = Math.PI * 0.5;
    corePivot.add(laserCore);
    laserCoreGeo.dispose();

    const laserGlassGeo = makeLatheProfile([
        [0, 0], [L.rLaser * 0.66, 0], [L.rLaser * 0.66, 0.006 * S], [0, 0.009 * S]
    ], 12);
    const laserGlass = makeMesh('peq_aim_lens_glass', laserGlassGeo, matGlass, false);
    laserGlass.position.set(L.laserX, L.laserY, L.frontZ + L.laserLen * 0.66);
    laserGlass.rotation.x = Math.PI * 0.5;
    unitGroup.add(laserGlass);
    laserGlassGeo.dispose();

    // 5. Top Activation Fire Button & Protective Guard Rails
    const fireWellGeo = makeRecessedPanel(0.068 * S, 0.014 * S, 0.056 * S, 0.010 * S, 0.006 * S, 0.002 * S, { upAxis: '+y' });
    const fireWell = makeMesh('peq_fire_button_well', fireWellGeo, matBody);
    fireWell.position.set(-0.014 * S, L.bodyTopY + deckCapH * 0.72, 0.088 * S * bodyLength);
    unitGroup.add(fireWell);
    fireWellGeo.dispose();

    const fireBtnGeo = makeRoundedBox(0.044 * S, 0.012 * S, 0.036 * S, 0.005 * S, 2, 2.4);
    const fireBtn = markNamedPart(makeMesh('peq_fire_button', fireBtnGeo, matRubber));
    fireBtn.position.set(-0.014 * S, L.bodyTopY + deckCapH * 0.78, 0.088 * S * bodyLength);
    unitGroup.add(fireBtn);
    fireBtnGeo.dispose();

    const guardRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.016 * S, 0.066 * S, 0.003 * S, 1, 2.5));
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const rail = makeMesh(`peq_fire_guard_${side}`, guardRailGeo, matBodyAlt);
        rail.position.set(-0.014 * S + sgn * 0.038 * S, L.bodyTopY + deckCapH * 0.90, 0.088 * S * bodyLength);
        unitGroup.add(rail);
    }
    guardRailGeo.dispose();

    // 6. Rotary Mode Selector Dial (Zeroed Rest Pose + Circular Legend Decal)
    const dialBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rDialBase, 0], [L.rDialBase, 0.012 * S], [L.rDialBase * 0.94, 0.015 * S], [0, 0.015 * S]
    ], 18));
    const dialBase = markNamedPart(makeMesh('peq_mode_dial_pedestal', dialBaseGeo, matMetal));
    dialBase.position.set(L.dialX, L.bodyTopY + deckCapH * 0.65, L.dialZ);
    unitGroup.add(dialBase);
    dialBaseGeo.dispose();

    mountSurfaceDecal('peq_mode_dial_legend', dialBase, matDecalDial, [L.rDialBase * 1.72, L.rDialBase * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: unitGroup
    });

    const modeDialPivot = mountPivotAtLocal('mode_dial_pivot', unitGroup, [L.dialX, L.bodyTopY + deckCapH * 0.65 + 0.015 * S, L.dialZ], {
        role: 'mode_selector', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-120, 120] }
    });
    const modeDialOffset = makeOffsetGroup(modeDialPivot, 'mode_dial_offset', [0, 0.35, 0]);

    const dialPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const r = i % 2 === 0 ? L.rDialKnob * 0.78 : L.rDialKnob * 0.66;
        dialPts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    const dialKnobGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(dialPts, 0.018 * S, 0.003 * S, { axis: 'y', bevelSegments: 2 }));
    const dialKnob = markNamedPart(makeMesh('peq_mode_dial_knob', dialKnobGeo, matRubber));
    dialKnob.position.set(0, 0.008 * S, 0);
    modeDialOffset.add(dialKnob);
    dialKnobGeo.dispose();

    const dialBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.011 * S, 0.014 * S, L.rDialKnob * 1.38, 0.003 * S, 1, 2.4));
    const dialBar = makeMesh('peq_mode_dial_pointer', dialBarGeo, matMetal);
    dialBar.position.set(0, 0.016 * S, 0.003 * S);
    modeDialOffset.add(dialBar);
    dialBarGeo.dispose();

    const dialPinGeo = makeLatheProfile([[0, 0], [0.004 * S, 0], [0.004 * S, 0.005 * S], [0, 0.006 * S]], 8);
    const dialPin = makeMesh('peq_mode_dial_index_pin', dialPinGeo, matBrass);
    dialPin.position.set(0, 0.022 * S, L.rDialKnob * 0.45);
    modeDialOffset.add(dialPin);
    dialPinGeo.dispose();

    // 7. Windage & Elevation Adjustment Turrets (Top EL + Side AZ)
    const turretGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rTurret, 0], [L.rTurret, 0.012 * S], [L.rTurret * 0.82, 0.016 * S], [0, 0.016 * S]
    ], 12));
    const slotGeo = makeRoundedBox(L.rTurret * 1.25, 0.004 * S, 0.004 * S, 0.001 * S, 1, 2.4);

    for (const [ti, tx, tz] of [[1, -0.068 * S, 0.030 * S * bodyLength], [2, 0.048 * S, -0.065 * S * bodyLength]]) {
        const tMesh = makeMesh(`peq_el_turret_${ti}`, turretGeo, matBrass);
        tMesh.position.set(tx, L.bodyTopY + deckCapH * 0.65, tz);
        unitGroup.add(tMesh);
        const sMesh = makeMesh(`peq_el_slot_${ti}`, slotGeo, matRubber);
        sMesh.position.set(tx, L.bodyTopY + deckCapH * 0.65 + 0.016 * S, tz);
        unitGroup.add(sMesh);
    }
    const azTurret = makeMesh('peq_az_turret_side', turretGeo, matBrass);
    azTurret.position.set(-L.bodyW * 0.5 + 0.004 * S, L.bodyCenterY + 0.006 * S, 0.045 * S * bodyLength);
    azTurret.rotation.z = Math.PI * 0.5;
    unitGroup.add(azTurret);
    turretGeo.dispose();
    slotGeo.dispose();

    // 8. Top Laser Caution Warning Stencil Decal (clear central top deck behind fire button)
    mountSurfaceDecal('peq_laser_warning_label', deckCap, matDecalWarning, [0.092 * S, 0.046 * S], {
        face: '+y', offsetUV: [0.012 * S, -0.016 * S * bodyLength], surfaceOffset: 0.0045, conformToSurface: 'auto', parent: unitGroup
    });

    // 9. Rear Face (-Z) Architecture: Crane Remote Jack, Status LED & Molded Ribs (back_34 detail)
    const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.78, L.bodyH * 0.72, 0.018 * S, 0.005 * S, 2, 2.5));
    const rearPlate = makeMesh('peq_rear_bulkhead', rearPlateGeo, matBodyAlt);
    rearPlate.position.set(-0.008 * S, L.bodyCenterY, L.rearZ + 0.002 * S);
    unitGroup.add(rearPlate);
    rearPlateGeo.dispose();

    const jackCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPlug * 1.18, 0], [L.rPlug * 1.18, 0.016 * S], [L.rPlug * 0.92, 0.020 * S], [0, 0.020 * S]
    ], 12));
    const jackCollar = markNamedPart(makeMesh('peq_crane_jack_port', jackCollarGeo, matMetal));
    jackCollar.position.set(-0.036 * S, L.bodyCenterY - 0.004 * S, L.rearZ - 0.002 * S);
    jackCollar.rotation.x = -Math.PI * 0.5;
    unitGroup.add(jackCollar);
    jackCollarGeo.dispose();

    const ledBezelGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.008 * S], [0, 0.008 * S]], 10);
    const ledBezel = makeMesh('peq_status_led_bezel', ledBezelGeo, matMetal);
    ledBezel.position.set(0.032 * S, L.bodyCenterY + 0.012 * S, L.rearZ - 0.004 * S);
    ledBezel.rotation.x = -Math.PI * 0.5;
    unitGroup.add(ledBezel);
    ledBezelGeo.dispose();

    const ledDotGeo = makeLatheProfile([[0, 0], [0.0065 * S, 0], [0.0065 * S, 0.006 * S], [0, 0.009 * S]], 10);
    const ledDot = makeMesh('peq_status_led_core', ledDotGeo, matLaserCore, false);
    ledDot.position.set(0.032 * S, L.bodyCenterY + 0.012 * S, L.rearZ - 0.010 * S);
    ledDot.rotation.x = -Math.PI * 0.5;
    unitGroup.add(ledDot);
    ledDotGeo.dispose();

    // 10. Side Housing Hex Fasteners (1.5x chunky rivets for tactile vinyl-industrial silhouette)
    const screwGeo = makeLatheProfile([
        [0, 0], [L.rScrew, 0], [L.rScrew, 0.006 * S], [L.rScrew * 0.72, 0.008 * S], [0, 0.008 * S]
    ], 8);
    for (const [si, sz] of [[1, -0.110], [2, -0.015], [3, 0.095]]) {
        const scrL = makeMesh(`peq_side_screw_${si}`, screwGeo, matMetal);
        scrL.position.set(-L.bodyW * 0.5 + 0.002 * S, L.bodyCenterY - 0.016 * S, sz * S * bodyLength);
        scrL.rotation.z = Math.PI * 0.5;
        unitGroup.add(scrL);
    }
    screwGeo.dispose();

    // 11. Structure Knob A: Hinged Flip-Up Rubber Lens Diffuser Caps + Retention Strap
    if (hasDiffuserCaps) {
        const capPivot = mountPivotAtLocal('diffuser_cap_pivot', unitGroup, [L.illumX, L.illumY + L.rIlluminator * 0.92, L.frontZ + L.illumLen * 0.72], {
            role: 'lens_diffuser_cap', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-110, 0] }
        });
        const capOffset = makeOffsetGroup(capPivot, 'diffuser_cap_offset', [-1.18, 0, 0]);

        const capHingeGeo = makeRoundedBox(0.022 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.4);
        const capHinge = makeMesh('peq_diffuser_hinge_tab', capHingeGeo, matRubber);
        capHinge.position.set(0, 0, 0.004 * S);
        capOffset.add(capHinge);
        capHingeGeo.dispose();

        const illumCapGeo = makeLatheProfile([
            [0, 0], [L.rIlluminator * 1.06, 0], [L.rIlluminator * 1.06, 0.016 * S],
            [L.rIlluminator * 0.92, 0.020 * S], [0, 0.020 * S]
        ], 14);
        const illumCap = markNamedPart(makeMesh('peq_ir_diffuser_cap', illumCapGeo, matRubber));
        illumCap.position.set(0, -L.rIlluminator * 0.92, 0.004 * S);
        illumCap.rotation.x = Math.PI * 0.5;
        capOffset.add(illumCap);
        illumCapGeo.dispose();

        const laserCapGeo = makeLatheProfile([
            [0, 0], [L.rLaser * 1.10, 0], [L.rLaser * 1.10, 0.014 * S],
            [L.rLaser * 0.94, 0.018 * S], [0, 0.018 * S]
        ], 12);
        const laserCap = makeMesh('peq_laser_diffuser_cap', laserCapGeo, matRubber);
        laserCap.position.set(L.laserX - L.illumX, -L.rIlluminator * 0.92, -0.002 * S);
        laserCap.rotation.x = Math.PI * 0.5;
        capOffset.add(laserCap);
        laserCapGeo.dispose();

        const capBridgeGeo = makeRoundedBox(Math.abs(L.laserX - L.illumX) * 0.85, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.4);
        const capBridge = makeMesh('peq_diffuser_bridge', capBridgeGeo, matRubber);
        capBridge.position.set((L.laserX - L.illumX) * 0.5, -L.rIlluminator * 0.92, 0.008 * S);
        capOffset.add(capBridge);
        capBridgeGeo.dispose();
    }

    // 12. Structure Knob B: Rear Crane Remote Plug, Coiled Cable & Rail Pressure Switch Pad
    let pressurePadMesh = null;
    if (hasPressureSwitch) {
        const plugGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rPlug * 0.96, 0], [L.rPlug * 0.96, 0.026 * S], [L.rPlug * 0.78, 0.032 * S], [0, 0.032 * S]
        ], 12));
        const plugMesh = markNamedPart(makeMesh('peq_crane_remote_plug', plugGeo, matRubber));
        plugMesh.position.set(-0.036 * S, L.bodyCenterY - 0.004 * S, L.rearZ - 0.014 * S);
        plugMesh.rotation.x = -Math.PI * 0.5;
        unitGroup.add(plugMesh);
        plugGeo.dispose();

        const padBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.padW, L.padH, L.padL, 0.006 * S, 2, 2.5));
        pressurePadMesh = markNamedPart(makeMesh('peq_pressure_switch_pad', padBodyGeo, matRubber));
        pressurePadMesh.position.set(L.padX, L.padH * 0.5, L.padZ);
        unitGroup.add(pressurePadMesh);
        padBodyGeo.dispose();

        const padStripGeo = makeRoundedBox(L.padW * 0.64, 0.008 * S, L.padL * 0.72, 0.003 * S, 1, 2.4);
        const padStrip = makeMesh('peq_pressure_pad_button', padStripGeo, matBodyAlt);
        padStrip.position.set(L.padX, L.padH + 0.002 * S, L.padZ);
        unitGroup.add(padStrip);
        padStripGeo.dispose();

        const padClipGeo = makeRoundedBox(L.padW * 1.08, L.padH * 0.55, 0.014 * S, 0.003 * S, 1, 2.4);
        for (const [ci, cz] of [[1, -0.055], [2, 0.055]]) {
            const clip = makeMesh(`peq_pad_rail_clip_${ci}`, padClipGeo, matMetal);
            clip.position.set(L.padX, L.padH * 0.36, L.padZ + cz * S);
            unitGroup.add(clip);
        }
        padClipGeo.dispose();

        const cablePts = [
            [-0.036 * S, L.bodyCenterY - 0.004 * S, L.rearZ - 0.038 * S],
            [-0.088 * S, L.bodyCenterY * 0.65, L.rearZ - 0.072 * S],
            [-0.158 * S, 0.022 * S, L.rearZ - 0.055 * S],
            [L.padX - 0.010 * S, 0.014 * S, L.padZ - L.padL * 0.5 - 0.024 * S],
            [L.padX, L.padH * 0.52, L.padZ - L.padL * 0.5 + 0.010 * S]
        ];
        const cableGeo = makeTaperedTube(cablePts, L.rCable, 18, 8, { profile: 'round' });
        unitGroup.add(makeMesh('peq_remote_switch_cable', cableGeo, matRubber));
        cableGeo.dispose();
    }

    // Standard Sockets & Analytical Colliders
    addSocket('pickup_center', animGroup, [0, L.bodyCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('muzzle_fx', animGroup, [L.laserX, L.laserY, L.frontZ + L.laserLen + 0.008 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('optic_rail', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'prop_small' });

    addAutoCollider([mainBody, railBase, battBody], { name: 'col_peq_main', type: 'box', parentNode: animGroup, layer: 'pickup' });
    if (pressurePadMesh) {
        addAutoCollider(pressurePadMesh, { name: 'col_peq_pressure_pad', type: 'box', parentNode: animGroup, layer: 'pickup' });
    }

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