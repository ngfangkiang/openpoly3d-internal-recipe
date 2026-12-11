// Asset: tactical_riot_shield | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (aegis_shield) | Rig: handheld_showcase | Pivot: grip-center (+Z front)

export const meta = {
    id: 'tactical_riot_shield',
    name: 'Tactical Riot Shield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'ballistic_cover', 'strobe_beacon'],
    sceneTags: ['shield', 'tactical', 'scifi', 'trooper', 'armor', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'stealth_ops', options: ['stealth_ops', 'rescue_amber', 'cyber_aegis'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldHeight: { type: 'number', group: 'proportion', default: 1.02, min: 0.84, max: 1.18, step: 0.06 },
        shieldWidth: { type: 'number', group: 'proportion', default: 0.58, min: 0.48, max: 0.68, step: 0.04 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'full_breach', options: ['standard', 'strobe_only', 'full_breach'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Riot Shield', values: { finish: 'stealth_ops', accentColor: '', shieldHeight: 1.02, shieldWidth: 0.58, attachmentStyle: 'full_breach', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Entry Shield', values: { finish: 'stealth_ops', accentColor: '', shieldHeight: 0.84, shieldWidth: 0.48, attachmentStyle: 'standard', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Tower Aegis', values: { finish: 'cyber_aegis', accentColor: '', shieldHeight: 1.18, shieldWidth: 0.68, attachmentStyle: 'full_breach', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Strobe', values: { finish: 'cyber_aegis', accentColor: '#00E5FF', shieldHeight: 1.04, shieldWidth: 0.58, attachmentStyle: 'strobe_only', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Rescue Hazard Shield', values: { finish: 'rescue_amber', accentColor: '#FF9E2C', shieldHeight: 0.96, shieldWidth: 0.64, attachmentStyle: 'strobe_only', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_stun_baton', 'tactical_breach_helmet', 'tactical_utility_belt', 'tactical_supply_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['stealth_ops', 'rescue_amber', 'cyber_aegis'], 'stealth_ops');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldHeight = clamp(options.shieldHeight, 0.84, 1.18, 1.02);
    const shieldWidth = clamp(options.shieldWidth, 0.48, 0.68, 0.58);
    const attachmentStyle = pick(options.attachmentStyle, ['standard', 'strobe_only', 'full_breach'], 'full_breach');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, shieldHeight, shieldWidth, attachmentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        stealth_ops: { armor: '#3A414A', trim: '#525964', rubber: '#262A30', metal: '#98A4B2', strap: '#444B54', glass: '#8FD3F4', glow: '#00E5FF', stripe: '#D4A24C' },
        rescue_amber: { armor: '#464E59', trim: '#D97724', rubber: '#282C33', metal: '#B8C4D0', strap: '#3E444D', glass: '#A2DDF7', glow: '#FF9E2C', stripe: '#F5C451' },
        cyber_aegis: { armor: '#2D3748', trim: '#2F6FD6', rubber: '#1F242D', metal: '#B8C4D0', strap: '#364152', glass: '#7CE4FF', glow: '#00E5FF', stripe: '#56CCF2' }
    };
    const pal = PALETTES[finish] || PALETTES.stealth_ops;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasStrobe = attachmentStyle === 'strobe_only' || attachmentStyle === 'full_breach';
    const hasBreachRam = attachmentStyle === 'full_breach';

    const h = shieldHeight * S;
    const w = shieldWidth * S;
    const slabD = 0.036 * S;
    const shieldZ = 0.098 * S;
    const shieldFrontZ = shieldZ + slabD * 0.5;
    const shieldRearZ = shieldZ - slabD * 0.5;
    const centerY = 0.02 * S;
    const viewW = w * 0.58;
    const viewH = Math.min(0.14 * S, h * 0.145);
    const viewLocalY = h * 0.245;

    const L = strictLayout({
        S, h, w, slabD, shieldZ, shieldFrontZ, shieldRearZ, centerY,
        viewW, viewH, viewLocalY,
        viewWorldY: centerY + viewLocalY,
        gripLen: 0.20 * S,
        rGrip: 0.022 * S,
        rBolt: 0.0095 * S,
        padY: -0.22 * S,
        plateY: centerY - h * 0.08,
        plateW: w * 0.70,
        plateH: h * 0.34,
        plateD: 0.016 * S,
        hasStrobe,
        hasBreachRam,
        edgeBoost: roleProfile.edgeStyle === 'crisp_faceted' ? 0.15 : 0.12
    });

    const matArmor = makeMat('mat_shield_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.46, metalness: 0.14, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_shield_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.34, metalness: 0.44, hdrMetalness: 0.78
    });
    const matRubber = makeMat('mat_shield_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_shield_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matStrap = makeMat('mat_shield_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_shield_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_shield_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.stealth_ops;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shield_armor) matByName.mat_shield_armor.color.set(p.armor);
        if (matByName.mat_shield_trim) matByName.mat_shield_trim.color.set(p.trim);
        if (matByName.mat_shield_rubber) matByName.mat_shield_rubber.color.set(p.rubber);
        if (matByName.mat_shield_metal) matByName.mat_shield_metal.color.set(p.metal);
        if (matByName.mat_shield_strap) matByName.mat_shield_strap.color.set(p.strap);
        if (matByName.mat_shield_glass) matByName.mat_shield_glass.color.set(p.glass);
        if (matByName.mat_shield_glow) {
            matByName.mat_shield_glow.color.set(g);
            setDayEmissive(matByName.mat_shield_glow, g, 0.30);
            setNightEmissive(matByName.mat_shield_glow, g, 1.55);
        }
    });

    // 1. Primary Ballistic Body (tapered octagonal silhouette with real viewport cutout)
    const hw = L.w * 0.5;
    const hh = L.h * 0.5;
    const outline2D = [
        [-hw * 0.74, -hh],
        [hw * 0.74, -hh],
        [hw * 0.94, -hh * 0.72],
        [hw, hh * 0.18],
        [hw * 0.96, hh * 0.78],
        [hw * 0.70, hh],
        [-hw * 0.70, hh],
        [-hw * 0.96, hh * 0.78],
        [-hw, hh * 0.18],
        [-hw * 0.94, -hh * 0.72]
    ];
    const vhw = L.viewW * 0.5;
    const vhh = L.viewH * 0.5;
    const viewportHole2D = [
        [-vhw, L.viewLocalY - vhh],
        [-vhw, L.viewLocalY + vhh],
        [vhw, L.viewLocalY + vhh],
        [vhw, L.viewLocalY - vhh]
    ];
    const bodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outline2D, L.slabD, 0.009 * S, {
        axis: 'z', cornerRadius: 0.026 * S, bevelSegments: 2, holes: [viewportHole2D]
    }), L.edgeBoost);
    const bodyMesh = markNamedPart(makeMesh('shield_ballistic_body', bodyGeo, matArmor));
    bodyMesh.position.set(0, L.centerY, L.shieldZ);
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    // 2. Ballistic Polycarbonate Viewport & Armored Frame
    const glassGeo = makeRoundedBox(L.viewW + 0.012 * S, L.viewH + 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.2);
    const glassMesh = markNamedPart(makeMesh('shield_viewport_glass', glassGeo, matGlass, false));
    glassMesh.position.set(0, L.viewWorldY, L.shieldZ);
    animGroup.add(glassMesh);
    glassGeo.dispose();

    const frameBarH = 0.026 * S;
    const frameBarD = 0.016 * S;
    const fTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.viewW + frameBarH * 2.1, frameBarH, frameBarD, 0.006 * S, 2, 2.4), L.edgeBoost);
    const fSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameBarH, L.viewH + 0.004 * S, frameBarD - 0.002 * S, 0.006 * S, 2, 2.4), L.edgeBoost);
    for (const [tag, zPos] of [['front', L.shieldFrontZ + 0.006 * S], ['rear', L.shieldRearZ - 0.006 * S]]) {
        const barMat = tag === 'front' ? matTrim : matRubber;
        for (const sy of [-1, 1]) {
            const hBar = makeMesh(`viewport_frame_${tag}_${sy > 0 ? 'top' : 'bot'}`, fTopGeo, barMat);
            hBar.position.set(0, L.viewWorldY + sy * (vhh + frameBarH * 0.42), zPos);
            animGroup.add(hBar);
        }
        for (const sx of [-1, 1]) {
            const vBar = makeMesh(`viewport_frame_${tag}_${sx > 0 ? 'l' : 'r'}`, fSideGeo, barMat);
            vBar.position.set(sx * (vhw + frameBarH * 0.44), L.viewWorldY, zPos);
            animGroup.add(vBar);
        }
    }
    fTopGeo.dispose();
    fSideGeo.dispose();

    // 3. Front Raised Armor Plate & 512px Tactical Stencil Decal
    const frontPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.012 * S, 2, 2.45), L.edgeBoost);
    const frontPlate = markNamedPart(makeMesh('shield_front_armor_plate', frontPlateGeo, matTrim));
    frontPlate.position.set(0, L.plateY, L.shieldFrontZ + L.plateD * 0.5 - 0.005 * S);
    animGroup.add(frontPlate);
    frontPlateGeo.dispose();

    const decalMat = makeCanvasDecal('mat_shield_decal', (ctx2d, cw, ch) => {
        ctx2d.fillStyle = pal.armor;
        ctx2d.fillRect(0, 0, cw, ch);
        ctx2d.strokeStyle = pal.stripe;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(18, 18, cw - 36, ch - 36);
        // Top & bottom hazard chevron bars
        ctx2d.fillStyle = pal.stripe;
        for (let i = 0; i < 6; i++) {
            const x0 = 36 + i * 74;
            ctx2d.beginPath();
            ctx2d.moveTo(x0, 38);
            ctx2d.lineTo(x0 + 44, 38);
            ctx2d.lineTo(x0 + 26, 78);
            ctx2d.lineTo(x0 - 18, 78);
            ctx2d.closePath();
            ctx2d.fill();
        }
        // Center hex shield emblem
        ctx2d.strokeStyle = '#EEF5FB';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(cw * 0.5, 118);
        ctx2d.lineTo(cw * 0.68, 152);
        ctx2d.lineTo(cw * 0.64, 248);
        ctx2d.lineTo(cw * 0.5, 294);
        ctx2d.lineTo(cw * 0.36, 248);
        ctx2d.lineTo(cw * 0.32, 152);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(cw * 0.44, 178, cw * 0.12, 56);
        // Bold tactical stencil designation
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AEGIS-04', cw * 0.5, 368, cw - 80);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('BALLISTIC DEFENSE', cw * 0.5, 434, cw - 80);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.12 });
    mountSurfaceDecal('shield_front_stencil', frontPlate, decalMat, [L.plateW * 0.84, L.plateH * 0.84], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 4. Perimeter Rubber Bumper Rails & Top/Bottom Caps
    const sideRailGeo = makeRoundedBox(0.032 * S, L.h * 0.68, L.slabD + 0.018 * S, 0.010 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`shield_bumper_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matRubber);
        rail.position.set(sx * (hw - 0.006 * S), L.centerY + 0.01 * S, L.shieldZ);
        animGroup.add(rail);
    }
    sideRailGeo.dispose();

    const capGeo = makeRoundedBox(L.w * 0.66, 0.034 * S, L.slabD + 0.022 * S, 0.010 * S, 2, 2.4);
    const topCap = makeMesh('shield_bumper_top', capGeo, matRubber);
    topCap.position.set(0, L.centerY + hh - 0.006 * S, L.shieldZ);
    animGroup.add(topCap);
    const botCap = makeMesh('shield_bumper_bot', capGeo, matRubber);
    botCap.position.set(0, L.centerY - hh + 0.006 * S, L.shieldZ);
    animGroup.add(botCap);
    capGeo.dispose();

    // Asymmetric front upper-left ID badge plate & gear clip
    const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.036 * S, 0.012 * S, 0.005 * S, 2, 2.3), L.edgeBoost);
    const idBadge = makeMesh('shield_id_badge', badgeGeo, matMetal);
    idBadge.position.set(hw * 0.56, L.centerY + hh * 0.82, L.shieldFrontZ + 0.005 * S);
    animGroup.add(idBadge);
    badgeGeo.dispose();

    // Chunky Hex Armor Bolts along Viewport & Front Plate
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.1, 0.012 * S, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    const boltPositions = [
        [-vhw - 0.012 * S, L.viewWorldY + vhh + 0.012 * S, L.shieldFrontZ + 0.014 * S],
        [vhw + 0.012 * S, L.viewWorldY + vhh + 0.012 * S, L.shieldFrontZ + 0.014 * S],
        [-vhw - 0.012 * S, L.viewWorldY - vhh - 0.012 * S, L.shieldFrontZ + 0.014 * S],
        [vhw + 0.012 * S, L.viewWorldY - vhh - 0.012 * S, L.shieldFrontZ + 0.014 * S],
        [-L.plateW * 0.42, L.plateY + L.plateH * 0.42, L.shieldFrontZ + L.plateD - 0.003 * S],
        [L.plateW * 0.42, L.plateY + L.plateH * 0.42, L.shieldFrontZ + L.plateD - 0.003 * S],
        [-L.plateW * 0.42, L.plateY - L.plateH * 0.42, L.shieldFrontZ + L.plateD - 0.003 * S],
        [L.plateW * 0.42, L.plateY - L.plateH * 0.42, L.shieldFrontZ + L.plateD - 0.003 * S]
    ];
    for (let i = 0; i < boltPositions.length; i++) {
        const bolt = makeMesh(`shield_hex_bolt_${i + 1}`, boltGeo, matMetal);
        bolt.position.set(boltPositions[i][0], boltPositions[i][1], boltPositions[i][2]);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // 5. Core Pivot (Tactical Strobe / Sensor Beacon on Upper Brow)
    const beaconY = L.centerY + hh * 0.80;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, beaconY, L.shieldFrontZ + 0.018 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-15, 15] }
    }));
    const beaconPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.036 * S, 0.026 * S, 0.008 * S, 2, 2.4), L.edgeBoost);
    corePivot.add(makeMesh('shield_beacon_housing', beaconPodGeo, matMetal));
    beaconPodGeo.dispose();

    const beaconLensGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.046 * S, 0.020 * S, 0.014 * S, 0.004 * S, 1, 2.2)));
    const beaconLens = makeMesh('shield_beacon_lens', beaconLensGeo, matGlow, false);
    beaconLens.position.set(0, 0, 0.011 * S);
    corePivot.add(beaconLens);
    beaconLensGeo.dispose();

    // 6. Optional Tactical Strobe Lightbar (Structure Knob)
    if (L.hasStrobe) {
        const strobeW = L.viewW * 0.92;
        const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(strobeW, 0.044 * S, 0.036 * S, 0.010 * S, 2, 2.45), L.edgeBoost);
        const strobeBar = markNamedPart(makeMesh('shield_strobe_bar', barGeo, matRubber));
        strobeBar.position.set(0, beaconY, L.shieldFrontZ + 0.010 * S);
        animGroup.add(strobeBar);
        barGeo.dispose();

        const sideLensGeo = makeRoundedBox(strobeW * 0.24, 0.020 * S, 0.014 * S, 0.004 * S, 1, 2.2);
        const guardGeo = makeRoundedBox(strobeW * 0.28, 0.009 * S, 0.024 * S, 0.003 * S, 1, 2.2);
        for (const sx of [-1, 1]) {
            const led = makeMesh(`strobe_led_${sx > 0 ? 'l' : 'r'}`, sideLensGeo, matGlow, false);
            led.position.set(sx * strobeW * 0.30, beaconY, L.shieldFrontZ + 0.026 * S);
            animGroup.add(led);
            const guardTop = makeMesh(`strobe_guard_${sx > 0 ? 'l' : 'r'}`, guardGeo, matMetal);
            guardTop.position.set(sx * strobeW * 0.30, beaconY + 0.022 * S, L.shieldFrontZ + 0.022 * S);
            animGroup.add(guardTop);
        }
        sideLensGeo.dispose();
        guardGeo.dispose();
    }

    // 7. Optional Lower Breaching Ram & Cheek Flanges (Structure Knob)
    if (L.hasBreachRam) {
        const ramY = L.centerY - hh + 0.068 * S;
        const ramGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w * 0.64, 0.048 * S, 0.046 * S, 0.010 * S, 2, 2.5), L.edgeBoost);
        const ramBar = markNamedPart(makeMesh('shield_breach_ram', ramGeo, matMetal));
        ramBar.position.set(0, ramY, L.shieldFrontZ + 0.028 * S);
        animGroup.add(ramBar);
        ramGeo.dispose();

        const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.024 * S, -0.022 * S], [0.024 * S, -0.022 * S], [0.016 * S, 0.022 * S], [-0.016 * S, 0.022 * S]
        ], 0.022 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }), L.edgeBoost);
        for (const sx of [-1, 1]) {
            makeStrutBetween(`ram_strut_${sx > 0 ? 'l' : 'r'}`, [sx * L.w * 0.22, ramY, L.shieldFrontZ - 0.010 * S], [sx * L.w * 0.22, ramY, L.shieldFrontZ + 0.028 * S], 0.014 * S, matTrim, { embed: 0.008 * S, parent: animGroup });
            const tooth = makeMesh(`ram_bumper_${sx > 0 ? 'l' : 'r'}`, toothGeo, matRubber);
            tooth.position.set(sx * L.w * 0.26, ramY, L.shieldFrontZ + 0.052 * S);
            animGroup.add(tooth);
        }
        toothGeo.dispose();

        // Angled upper side cheek-wings for heavy tactical silhouette
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.11 * S], [0.052 * S, -0.08 * S], [0.044 * S, 0.08 * S], [0, 0.11 * S]
        ], 0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }), L.edgeBoost);
        for (const sx of [-1, 1]) {
            const wing = makeMesh(`shield_cheek_wing_${sx > 0 ? 'l' : 'r'}`, wingGeo, matTrim);
            wing.position.set(sx * (hw - 0.012 * S), L.viewWorldY, L.shieldZ + 0.006 * S);
            if (sx < 0) wing.rotation.y = Math.PI;
            animGroup.add(wing);
        }
        wingGeo.dispose();
    }

    // 8. Rear Ergonomics: Vertical Tactical Grip at [0,0,0], Forearm Cushion, Dual Straps & Battery Pack
    const spineGeo = makeRoundedBox(0.11 * S, L.h * 0.62, 0.018 * S, 0.008 * S, 2, 2.4);
    const rearSpine = markNamedPart(makeMesh('shield_rear_spine', spineGeo, matTrim));
    rearSpine.position.set(0, L.centerY - 0.12 * S, L.shieldRearZ - 0.004 * S);
    animGroup.add(rearSpine);
    spineGeo.dispose();

    const gripRes = buildSculptedWeaponGrip({ grip: matRubber, metal: matMetal, gem: matGlow }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'shield_main_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    for (const sy of [-1, 1]) {
        const by = sy * (L.gripLen * 0.45);
        makeStrutBetween(`grip_bracket_${sy > 0 ? 'top' : 'bot'}`, [0, by, 0], [0, by, L.shieldRearZ + 0.012 * S], 0.015 * S, matMetal, { embed: 0.010 * S, parent: animGroup });
    }

    const padGeo = makeRoundedBox(0.145 * S, 0.22 * S, 0.032 * S, 0.014 * S, 2, 2.5);
    const armPad = markNamedPart(makeMesh('shield_forearm_pad', padGeo, matRubber));
    armPad.position.set(0, L.padY, L.shieldRearZ - 0.018 * S);
    animGroup.add(armPad);
    padGeo.dispose();

    const buckleGeo = makeRoundedBox(0.026 * S, 0.042 * S, 0.014 * S, 0.005 * S, 2, 2.3);
    for (const [idx, sy] of [-0.165 * S, -0.275 * S].entries()) {
        const strapPts = [
            [-0.068 * S, sy, L.shieldRearZ - 0.006 * S],
            [-0.088 * S, sy, L.shieldRearZ - 0.056 * S],
            [-0.048 * S, sy, L.shieldRearZ - 0.098 * S],
            [0, sy, L.shieldRearZ - 0.106 * S],
            [0.048 * S, sy, L.shieldRearZ - 0.098 * S],
            [0.088 * S, sy, L.shieldRearZ - 0.056 * S],
            [0.068 * S, sy, L.shieldRearZ - 0.006 * S]
        ];
        const strapGeo = makeTaperedTube(strapPts, 0.018 * S, 14, 6, {
            profile: 'strap', aspect: 0.26, normalHint: [0, 1, 0], capEnds: true
        });
        animGroup.add(makeMesh(`shield_arm_strap_${idx + 1}`, strapGeo, matStrap));
        strapGeo.dispose();

        const buckle = makeMesh(`shield_strap_buckle_${idx + 1}`, buckleGeo, matMetal);
        buckle.position.set(-0.072 * S, sy, L.shieldRearZ - 0.078 * S);
        buckle.rotation.y = -0.65;
        animGroup.add(buckle);
    }
    buckleGeo.dispose();

    // Asymmetric rear tactical power pack & conduit cable (+X rear flank)
    const packGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, 0.115 * S, 0.036 * S, 0.010 * S, 2, 2.4), L.edgeBoost);
    const powerPack = markNamedPart(makeMesh('shield_rear_power_pack', packGeo, matArmor));
    powerPack.position.set(0.145 * S, -0.02 * S, L.shieldRearZ - 0.016 * S);
    animGroup.add(powerPack);
    packGeo.dispose();

    const ledDotGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    const ledDot = makeMesh('shield_power_led', ledDotGeo, matGlow, false);
    ledDot.position.set(0.145 * S, 0.018 * S, L.shieldRearZ - 0.035 * S);
    animGroup.add(ledDot);
    ledDotGeo.dispose();

    const cableGeo = makeTaperedTube([
        [0.145 * S, 0.035 * S, L.shieldRearZ - 0.014 * S],
        [0.155 * S, 0.14 * S, L.shieldRearZ - 0.012 * S],
        [0.125 * S, L.viewWorldY + vhh + 0.035 * S, L.shieldRearZ - 0.010 * S],
        [0.04 * S, beaconY, L.shieldRearZ + 0.006 * S]
    ], 0.0075 * S, 12, 6, { profile: 'round', capEnds: true });
    animGroup.add(makeMesh('shield_power_conduit', cableGeo, matRubber));
    cableGeo.dispose();

    // 9. Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, beaconY, L.shieldFrontZ + 0.048 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_impact', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_shield_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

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