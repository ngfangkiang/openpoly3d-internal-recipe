// Asset: plasma_axe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi sci-fi Plasma Battle Axe with rotating reactor core_pivot,
// beveled emitter cheeks, plasma crescent edge, optional double-bit & skinned power tether.

export const meta = {
    id: 'plasma_axe',
    name: 'Plasma Battle Axe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'axe', 'plasma', 'scifi', 'cyber', 'melee', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        haftLength: { type: 'number', group: 'proportion', default: 0.92, min: 0.76, max: 1.12, step: 0.06 },
        isDoubleBit: { type: 'boolean', group: 'structure', default: false },
        hasPowerTether: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Plasma Axe', values: { rarity: 'legendary', accentColor: '', haftLength: 0.92, isDoubleBit: false, hasPowerTether: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Breacher Hatchet', values: { rarity: 'rare', accentColor: '', haftLength: 0.76, isDoubleBit: false, hasPowerTether: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Twin-Plasma Axe', values: { rarity: 'legendary', accentColor: '', haftLength: 1.12, isDoubleBit: true, hasPowerTether: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overclocked Ion Axe', values: { rarity: 'epic', accentColor: '#00E5FF', haftLength: 0.98, isDoubleBit: false, hasPowerTether: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Solar Double-Bit', values: { rarity: 'epic', accentColor: '#FF9E2C', haftLength: 0.88, isDoubleBit: true, hasPowerTether: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cyber_trooper_hero', 'plasma_energy_shield', 'tactical_jetpack_wings', 'scifi_supply_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const haftLength = clamp(options.haftLength, 0.76, 1.12, 0.92);
    const isDoubleBit = Boolean(options.isDoubleBit);
    const hasPowerTether = options.hasPowerTether !== undefined ? Boolean(options.hasPowerTether) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, haftLength, isDoubleBit, hasPowerTether, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { armor: '#B8C4D0', chassis: '#303640', trim: '#7D8998', grip: '#2D323A', tether: '#2F6FD6', plasma: '#00E5FF' },
        epic: { armor: '#9CA8BA', chassis: '#252934', trim: '#6B5A8E', grip: '#2B2635', tether: '#A371F7', plasma: '#FF3B6B' },
        legendary: { armor: '#DCE4EC', chassis: '#2B313B', trim: '#D4A24C', grip: '#32363E', tether: '#C93B4B', plasma: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const plasmaHex = resolveHex(accentColor, pal.plasma);

    const gripLen = 0.25 * S;
    const headCenterY = (haftLength - 0.16) * S;
    const headThickX = 0.068 * S;
    const foregripY = headCenterY * 0.44;
    const tipY = headCenterY + 0.23 * S;

    const L = strictLayout({
        S,
        gripLen,
        rGrip: 0.024 * S,
        rHaft: 0.026 * S,
        haftW: 0.048 * S,
        haftD: 0.056 * S,
        foregripY,
        foregripLen: 0.18 * S,
        headCenterY,
        headThickX,
        rCore: 0.042 * S,
        rCapCell: 0.020 * S,
        tipY
    });

    const matArmor = makeMat('mat_axe_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matChassis = makeMat('mat_axe_chassis', 'metal_hardware', {
        color: pal.chassis, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80,
        microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_axe_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGrip = makeMat('mat_axe_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.82, metalness: 0.03, microKind: 'knurled_grip'
    });
    const matTether = makeMat('mat_axe_tether', 'cloth_accent', {
        color: pal.tether, roughness: 0.78, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matPlasma = makeMat('mat_axe_plasma', 'emissive_core', {
        color: plasmaHex, roughness: 0.10, metalness: 0.12,
        emissive: plasmaHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: plasmaHex, dayEmissiveIntensity: 0.45,
        nightEmissive: plasmaHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.plasma);
        if (matByName.mat_axe_armor) matByName.mat_axe_armor.color.set(p.armor);
        if (matByName.mat_axe_chassis) matByName.mat_axe_chassis.color.set(p.chassis);
        if (matByName.mat_axe_trim) matByName.mat_axe_trim.color.set(p.trim);
        if (matByName.mat_axe_tether) matByName.mat_axe_tether.color.set(p.tether);
        if (matByName.mat_axe_plasma) {
            matByName.mat_axe_plasma.color.set(g);
            setDayEmissive(matByName.mat_axe_plasma, g, 0.45);
            setNightEmissive(matByName.mat_axe_plasma, g, 1.55);
        }
    });

    // 1. Primary ergonomic grip strictly centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matPlasma }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Lower handguard collar above primary grip
    const guardY = gripRes.topY + 0.018 * S;
    const lowerGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.056 * S, -0.022 * S], [0.072 * S, -0.024 * S], [0.088 * S, 0.010 * S],
        [0.054 * S, 0.028 * S], [-0.048 * S, 0.024 * S], [-0.064 * S, 0.004 * S]
    ], L.haftW * 1.38, 0.009 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const lowerGuard = markNamedPart(makeMesh('axe_handguard_collar', lowerGuardGeo, matTrim));
    lowerGuard.position.set(0, guardY, 0);
    animGroup.add(lowerGuard);
    lowerGuardGeo.dispose();

    // 3. Structural armored haft spine from lower guard into axe head hub
    const spineBotY = guardY + 0.006 * S;
    const spineTopY = L.headCenterY + 0.065 * S;
    const spineLen = spineTopY - spineBotY;
    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.haftW, spineLen, L.haftD, 0.012 * S, 2, 2.5));
    const spineMesh = markNamedPart(makeMesh('axe_haft_spine', spineGeo, matChassis));
    spineMesh.position.set(0, (spineBotY + spineTopY) * 0.5, 0);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    // 4. Two-handed knurled foregrip sleeve & retaining collars
    const foregripGeo = makeLatheProfile([
        [0, -L.foregripLen * 0.5],
        [L.rHaft * 1.18, -L.foregripLen * 0.5],
        [L.rHaft * 1.24, -L.foregripLen * 0.34],
        [L.rHaft * 1.28, 0],
        [L.rHaft * 1.24, L.foregripLen * 0.34],
        [L.rHaft * 1.18, L.foregripLen * 0.5],
        [0, L.foregripLen * 0.5]
    ], 16, [0.96, 1.0, 1.14]);
    const foregripMesh = markNamedPart(makeMesh('axe_foregrip_sleeve', foregripGeo, matGrip));
    foregripMesh.position.set(0, L.foregripY, 0);
    animGroup.add(foregripMesh);
    foregripGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.haftW * 1.24, 0.032 * S, L.haftD * 1.24, 0.009 * S, 2, 2.4));
    for (const [tag, cy] of [['bot', L.foregripY - L.foregripLen * 0.52], ['top', L.foregripY + L.foregripLen * 0.52]]) {
        const col = makeMesh(`axe_foregrip_collar_${tag}`, collarGeo, matTrim);
        col.position.set(0, cy, 0);
        animGroup.add(col);
    }
    collarGeo.dispose();

    // Upper neck bolster collar transitioning haft into axe head
    const neckCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 1.06, 0.062 * S, 0.092 * S, 0.014 * S, 2, 2.5));
    const neckCollar = markNamedPart(makeMesh('axe_head_collar', neckCollarGeo, matArmor));
    neckCollar.position.set(0, L.headCenterY - 0.105 * S, 0);
    animGroup.add(neckCollar);
    neckCollarGeo.dispose();

    // External power conduit cables linking foregrip collar into head housing
    for (const sz of [-1, 1]) {
        const conduitGeo = makeTaperedTube([
            [0, L.foregripY + L.foregripLen * 0.48, sz * (L.haftD * 0.45)],
            [0, L.foregripY + L.foregripLen * 0.65, sz * (L.haftD * 0.72)],
            [0, L.headCenterY - 0.115 * S, sz * (L.haftD * 0.76)],
            [0, L.headCenterY - 0.045 * S, sz * (L.haftD * 0.48)]
        ], [0.009 * S, 0.010 * S, 0.010 * S, 0.009 * S], 14, 8, { profile: 'round' });
        animGroup.add(makeMesh(`axe_power_conduit_${sz > 0 ? 'f' : 'b'}`, conduitGeo, matTrim));
        conduitGeo.dispose();
    }

    // 5. Asymmetric +X Plasma Capacitor Cell on upper haft
    const capY = L.headCenterY - 0.165 * S;
    const capX = L.haftW * 0.5 + L.rCapCell * 0.82;
    const capZ = -0.010 * S;
    const capBodyGeo = makeLatheProfile([
        [0, -0.052 * S], [L.rCapCell * 0.86, -0.052 * S], [L.rCapCell, -0.040 * S],
        [L.rCapCell, 0.040 * S], [L.rCapCell * 0.86, 0.052 * S], [0, 0.052 * S]
    ], 14);
    const capBody = markNamedPart(makeMesh('axe_capacitor_cell', capBodyGeo, matArmor));
    capBody.position.set(capX, capY, capZ);
    animGroup.add(capBody);
    capBodyGeo.dispose();

    const capBracketGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.034 * S, 0.005 * S, 2, 2.4);
    for (const dy of [-0.034 * S, 0.034 * S]) {
        const br = makeMesh(`axe_cap_bracket_${dy > 0 ? 'top' : 'bot'}`, capBracketGeo, matChassis);
        br.position.set(capX - 0.014 * S, capY + dy, capZ);
        animGroup.add(br);
    }
    capBracketGeo.dispose();

    const capStripGeo = makeRoundedBox(0.010 * S, 0.056 * S, 0.010 * S, 0.003 * S, 2, 2.2);
    const capStrip = makeMesh('axe_cap_charge_strip', capStripGeo, matPlasma, false);
    capStrip.position.set(capX + L.rCapCell * 0.78, capY, capZ);
    animGroup.add(capStrip);
    capStripGeo.dispose();

    // 6. Central Axe Head Hub & Recessed Cooling Vents
    const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 1.12, 0.168 * S, 0.128 * S, 0.018 * S, 2, 2.5));
    const hubMesh = markNamedPart(makeMesh('axe_head_hub', hubGeo, matChassis));
    hubMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(hubMesh);
    hubGeo.dispose();

    // Core reactor bezel rings on ±X + rotating core_pivot energy gem
    const bezelGeo = new THREE.TorusGeometry(L.rCore * 1.04, 0.011 * S, 8, 18);
    for (const sx of [-1, 1]) {
        const ring = makeMesh(`axe_core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelGeo, matTrim);
        ring.rotation.y = Math.PI * 0.5;
        ring.position.set(sx * (L.headThickX * 0.56), L.headCenterY, 0);
        animGroup.add(ring);
    }
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.headCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 18, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.96, 0)));
    const coreMesh = makeMesh('axe_reactor_core', coreGeo, matPlasma, false);
    coreMesh.scale.set(1.38, 0.94, 0.94);
    corePivot.add(coreMesh);
    coreGeo.dispose();

    // Helper to build a layered emitter cheek + rail + crescent plasma blade on +Z (sideSign = +1) or -Z (sideSign = -1)
    const mirrorPts = (pts, sign) => sign > 0 ? pts : pts.slice().reverse().map(([u, v]) => [-u, v]);

    const buildPlasmaBit = (sideSign) => {
        const tag = sideSign > 0 ? 'front' : 'rear';
        const cheekPts = mirrorPts([
            [0.026 * S, -0.084 * S], [0.162 * S, -0.152 * S], [0.204 * S, -0.114 * S],
            [0.194 * S, 0.0], [0.210 * S, 0.124 * S], [0.168 * S, 0.166 * S], [0.026 * S, 0.094 * S]
        ], sideSign);
        const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.headThickX, 0.012 * S, {
            axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
        }), 0.15);
        const cheekMesh = markNamedPart(makeMesh(`axe_cheek_${tag}`, cheekGeo, matArmor));
        cheekMesh.position.set(0, L.headCenterY, 0);
        animGroup.add(cheekMesh);
        cheekGeo.dispose();

        const railPts = mirrorPts([
            [0.155 * S, -0.135 * S], [0.210 * S, -0.164 * S], [0.232 * S, -0.086 * S],
            [0.224 * S, 0.0], [0.236 * S, 0.096 * S], [0.215 * S, 0.174 * S],
            [0.155 * S, 0.145 * S], [0.184 * S, 0.0]
        ], sideSign);
        const railGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(railPts, L.headThickX * 0.68, 0.008 * S, {
            axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
        }), 0.12);
        const railMesh = makeMesh(`axe_emitter_rail_${tag}`, railGeo, matChassis);
        railMesh.position.set(0, L.headCenterY, 0);
        animGroup.add(railMesh);
        railGeo.dispose();

        const bladePts = mirrorPts([
            [0.198 * S, -0.148 * S], [0.248 * S, -0.204 * S], [0.282 * S, -0.104 * S],
            [0.292 * S, 0.006 * S], [0.284 * S, 0.118 * S], [0.252 * S, 0.216 * S],
            [0.198 * S, 0.158 * S], [0.222 * S, 0.004 * S]
        ], sideSign);
        const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.headThickX * 0.34, 0.009 * S, {
            axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
        }), 0.16);
        const bladeMesh = markNamedPart(makeMesh(`axe_plasma_blade_${tag}`, bladeGeo, matPlasma, false));
        bladeMesh.position.set(0, L.headCenterY, 0);
        animGroup.add(bladeMesh);
        bladeGeo.dispose();

        // Recessed side cooling vents on ±X flanks of the cheek
        for (const sx of [-1, 1]) {
            const ventGeo = makeRecessedPanel(0.018 * S, 0.048 * S, 0.052 * S, 0.007 * S, 0.008 * S, 0.003 * S, {
                upAxis: sx > 0 ? '+x' : '-x'
            });
            const vent = makeMesh(`axe_vent_${tag}_${sx > 0 ? 'l' : 'r'}`, ventGeo, matChassis);
            vent.position.set(sx * (L.headThickX * 0.50 + 0.003 * S), L.headCenterY - 0.068 * S, sideSign * 0.115 * S);
            animGroup.add(vent);
            ventGeo.dispose();
        }

        return cheekMesh;
    };

    // 7. Front Plasma Blade (+Z)
    const frontCheek = buildPlasmaBit(1);

    // 8. Rear Counterweight (-Z): Double-Bit Plasma Blade OR Heavy Kinetic Breaker Spike
    if (isDoubleBit) {
        buildPlasmaBit(-1);
    } else {
        const pollGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.025 * S, 0.078 * S], [-0.125 * S, 0.082 * S], [-0.178 * S, 0.022 * S],
            [-0.165 * S, -0.028 * S], [-0.115 * S, -0.072 * S], [-0.025 * S, -0.070 * S]
        ], L.headThickX * 0.84, 0.011 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.15);
        const pollMesh = markNamedPart(makeMesh('axe_rear_breaker_poll', pollGeo, matArmor));
        pollMesh.position.set(0, L.headCenterY, 0);
        animGroup.add(pollMesh);
        pollGeo.dispose();

        const pollTipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 0.56, 0.056 * S, 0.036 * S, 0.008 * S, 2, 2.4));
        const pollTip = makeMesh('axe_rear_breaker_cap', pollTipGeo, matTrim);
        pollTip.position.set(0, L.headCenterY + 0.002 * S, -0.155 * S);
        animGroup.add(pollTip);
        pollTipGeo.dispose();
    }

    // 9. Top Crown Condenser Spike (+Y tip)
    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.052 * S, 0.068 * S], [0.062 * S, 0.068 * S], [0.042 * S, 0.162 * S],
        [0.006 * S, 0.224 * S], [-0.036 * S, 0.156 * S]
    ], L.headThickX * 0.62, 0.009 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.15);
    const crownMesh = markNamedPart(makeMesh('axe_crown_spike', crownGeo, matTrim));
    crownMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    // 10. Oversized Chunky Rivets on Axe Head Cheeks
    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    const rivetCoords = [
        [0.088 * S, 0.082 * S], [0.088 * S, -0.078 * S],
        [0.148 * S, 0.112 * S], [0.148 * S, -0.106 * S]
    ];
    for (const [idx, [rz, ry]] of rivetCoords.entries()) {
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`axe_cheek_rivet_${idx}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matTrim);
            riv.position.set(sx * (L.headThickX * 0.50), L.headCenterY + ry, rz);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 11. 512px Tactical Plasma Serial & Hazard Chevron Decal on Front Cheek (±X)
    const cheekDecalMat = makeCanvasDecal('mat_axe_cheek_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.chassis;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = plasmaHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.22, h * 0.34);
        ctx2d.lineTo(w * 0.50, h * 0.18);
        ctx2d.lineTo(w * 0.78, h * 0.34);
        ctx2d.lineTo(w * 0.78, h * 0.46);
        ctx2d.lineTo(w * 0.50, h * 0.30);
        ctx2d.lineTo(w * 0.22, h * 0.46);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = pal.chassis;
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PLX-09', w * 0.50, h * 0.68, w * 0.78);
    }, { width: 512, height: 512, roughness: 0.30, metalness: 0.25 });

    mountSurfaceDecal('axe_cheek_decal_l', frontCheek, cheekDecalMat, [0.068 * S, 0.068 * S], {
        face: '+x', offsetUV: [0.005 * S, 0.025 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('axe_cheek_decal_r', frontCheek, cheekDecalMat, [0.068 * S, 0.068 * S], {
        face: '-x', offsetUV: [-0.005 * S, 0.025 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 12. Optional Skinned Pommel Power Tether (<= 0.15 m)
    if (hasPowerTether) {
        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('axe_pommel_ring', ringGeo, matTrim);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.011 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tetherPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tether = makeSkinnedTube('axe_power_tether', [
            [0, 0, 0], [0.007 * S, -0.068 * S, -0.010 * S], [0.013 * S, -0.142 * S, -0.016 * S]
        ], [0.014 * S, 0.021 * S, 0.008 * S], matTether, {
            boneCount: 3, bonePrefix: 'tassel', parent: tetherPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tether.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-35, 35] }
            });
        }
    }

    // 13. Standard Weapon Sockets & Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.foregripY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}