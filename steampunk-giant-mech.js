// Asset: steampunk_giant_mech | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16B_combat_walker_mech | Rig: biped_humanoid (lite_11 / standard_15)
// Brass-and-ironclad bipedal colossus with hinged furnace cockpit, twin boiler stacks, and hydraulic knee pistons.

export const meta = {
    id: 'steampunk_giant_mech',
    name: 'Steampunk Giant Mech',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16B_combat_walker_mech',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['combat_mech', 'bipedal_walker', 'openable_cockpit', 'steam_boiler'],
    sceneTags: ['steampunk', 'mech', 'colossus', 'brass', 'ironclad', 'dieselpunk'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'victorian_brass', options: ['victorian_brass', 'ironclad_obsidian', 'copper_verdigris'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armorBulk: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasBoilerStacks: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Victorian Colossus',
            values: { colorway: 'victorian_brass', accentColor: '', armorBulk: 1.0, hasBoilerStacks: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Scout Automaton',
            values: { colorway: 'copper_verdigris', accentColor: '', armorBulk: 0.85, hasBoilerStacks: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Dreadnought Titan',
            values: { colorway: 'ironclad_obsidian', accentColor: '', armorBulk: 1.2, hasBoilerStacks: true, openAmount: 0.0, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Furnace Overdrive',
            values: { colorway: 'ironclad_obsidian', accentColor: '#FF9E2C', armorBulk: 1.05, hasBoilerStacks: true, openAmount: 0.75, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Aether Striker',
            values: { colorway: 'copper_verdigris', accentColor: '#00E5FF', armorBulk: 1.15, hasBoilerStacks: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['brass_steam_cannon', 'clockwork_airship_dock', 'aether_boiler_generator', 'steampunk_engineer_pilot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal, registerJoint,
        buildHumanoidRigTrunk, makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand,
        makeHelmetShell, makeHelmetVisor, makeVinylHead,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude, makeCogPoints,
        makeTaperedTube, makeStrutBetween, buildTelescopingPiston, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['victorian_brass', 'ironclad_obsidian', 'copper_verdigris'], 'victorian_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armorBulk = clamp(options.armorBulk, 0.85, 1.2, 1.0);
    const hasBoilerStacks = options.hasBoilerStacks !== undefined ? Boolean(options.hasBoilerStacks) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, armorBulk, hasBoilerStacks, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        victorian_brass: {
            armor: '#7D4E34', brass: '#D4A24C', copper: '#B8693E',
            iron: '#363B42', leather: '#5A3A22', glow: '#FF9E2C'
        },
        ironclad_obsidian: {
            armor: '#3F4752', brass: '#C99842', copper: '#A45A38',
            iron: '#242830', leather: '#473021', glow: '#FF6B2B'
        },
        copper_verdigris: {
            armor: '#4E7A72', brass: '#CFA052', copper: '#C26E44',
            iron: '#323A42', leather: '#5C3D26', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.victorian_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const upperLegLen = 0.56 * S;
    const lowerLegLen = 0.56 * S;
    const soleH = 0.16 * S;
    const hipY = upperLegLen + lowerLegLen + soleH;
    const torsoH = 0.96 * S;
    const chestLocalY = torsoH * 0.44;
    const neckLocalY = torsoH + 0.02 * S;
    const headH = 0.68 * S;
    const torsoW = 0.92 * S * armorBulk;
    const torsoD = 0.72 * S * (0.92 + 0.08 * armorBulk);

    const L = strictLayout({
        S, armorBulk, openAmount,
        hipY, torsoLocalY: 0.08 * S, torsoH, chestLocalY, neckLocalY,
        chestToNeckY: neckLocalY - chestLocalY,
        torsoW, torsoD,
        pelvisW: 0.72 * S * armorBulk, pelvisH: 0.28 * S, pelvisD: 0.52 * S,
        headH,
        hipX: 0.27 * S * (0.92 + 0.08 * armorBulk),
        upperLegLen, lowerLegLen, soleH,
        rLegTop: 0.145 * S * armorBulk, rLegJoint: 0.125 * S * armorBulk, rLegEnd: 0.115 * S * armorBulk,
        shoulderX: torsoW * 0.54 + 0.07 * S,
        shoulderY: torsoH * 0.78,
        pauldronX: torsoW * 0.52 + 0.05 * S,
        upperArmLen: 0.48 * S, lowerArmLen: 0.46 * S,
        rArmTop: 0.125 * S * armorBulk, rArmJoint: 0.105 * S * armorBulk, rArmEnd: 0.095 * S * armorBulk,
        chestBayW: 0.52 * S * armorBulk, chestBayH: 0.48 * S, chestBayD: 0.22 * S,
        boilerW: 0.74 * S * armorBulk, boilerH: 0.72 * S, boilerD: 0.36 * S,
        rStack: 0.082 * S, stackH: 0.86 * S,
        rGauge: 0.095 * S,
        rPistonCyl: 0.036 * S, rPistonRod: 0.020 * S,
        footW: 0.32 * S * armorBulk, footD: 0.44 * S
    });

    const matArmor = makeMat('mat_mech_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.26, metalness: 0.44, hdrMetalness: 0.82,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_mech_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal', weathering: 'subtle'
    });
    const matCopper = makeMat('mat_mech_copper', 'secondary_trim', {
        color: pal.copper, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88,
        microKind: 'metal', weathering: 'subtle'
    });
    const matIron = makeMat('mat_mech_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.48, metalness: 0.48, hdrMetalness: 0.82,
        microKind: 'metal', weathering: 'subtle'
    });
    const matLeather = makeMat('mat_mech_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.76, metalness: 0.04,
        microKind: 'leather'
    });
    const matGlow = makeMat('mat_mech_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_decal_gauge', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#F6EBCE';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3B2B1C';
        ctx.lineWidth = w * 0.045;
        ctx.stroke();
        for (let i = 0; i <= 10; i++) {
            const ang = Math.PI * 0.75 + (i / 10) * Math.PI * 1.5;
            const r0 = r * 0.74, r1 = r * 0.90;
            ctx.strokeStyle = i >= 8 ? '#C93B4B' : '#2C2218';
            ctx.lineWidth = i % 2 === 0 ? w * 0.025 : w * 0.014;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
            ctx.stroke();
        }
        ctx.fillStyle = '#2C2218';
        ctx.font = `bold ${Math.round(w * 0.13)}px serif`;
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + r * 0.56, w * 0.5);
        ctx.strokeStyle = '#B82E2E';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.54, cy - r * 0.42);
        ctx.stroke();
        ctx.fillStyle = '#3B2B1C';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.06, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.24, metalness: 0.08,
        dayEmissive: '#FFF0C8', dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    const matUnitDecal = makeCanvasDecal('mat_decal_insignia', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E5C068';
        ctx.lineWidth = w * 0.028;
        ctx.strokeRect(w * 0.06, h * 0.08, w * 0.88, h * 0.84);
        ctx.fillStyle = '#E5C068';
        ctx.fillRect(w * 0.10, h * 0.15, w * 0.80, h * 0.10);
        ctx.fillRect(w * 0.10, h * 0.75, w * 0.80, h * 0.10);
        ctx.fillStyle = '#FFF3D1';
        ctx.font = `bold ${Math.round(h * 0.30)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MK-IV', w * 0.5, h * 0.46, w * 0.78);
        ctx.font = `bold ${Math.round(h * 0.12)}px monospace`;
        ctx.fillText('AETHER CORPS', w * 0.5, h * 0.66, w * 0.76);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.22 });

    const matHudDecal = makeCanvasDecal('mat_decal_hud', (ctx, w, h) => {
        ctx.fillStyle = '#191410';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#E5C068';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('PRESSURE 84%', w * 0.5, h * 0.36, w * 0.84);
        ctx.fillStyle = glowHex;
        ctx.fillRect(w * 0.14, h * 0.52, w * 0.60, h * 0.16);
        ctx.strokeStyle = '#E5C068';
        ctx.lineWidth = 4;
        ctx.strokeRect(w * 0.14, h * 0.52, w * 0.72, h * 0.16);
        ctx.fillStyle = '#FFF3D1';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('BOILER NOMINAL', w * 0.5, h * 0.84, w * 0.84);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.2, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.victorian_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mech_armor) matByName.mat_mech_armor.color.set(p.armor);
        if (matByName.mat_mech_brass) matByName.mat_mech_brass.color.set(p.brass);
        if (matByName.mat_mech_copper) matByName.mat_mech_copper.color.set(p.copper);
        if (matByName.mat_mech_iron) matByName.mat_mech_iron.color.set(p.iron);
        if (matByName.mat_mech_leather) matByName.mat_mech_leather.color.set(p.leather);
        if (matByName.mat_mech_glow) {
            matByName.mat_mech_glow.color.set(g);
            setDayEmissive(matByName.mat_mech_glow, g, 0.38);
            setNightEmissive(matByName.mat_mech_glow, g, 1.65);
        }
        if (matByName.mat_decal_gauge) setNightEmissive(matByName.mat_decal_gauge, g, 0.55);
        if (matByName.mat_decal_hud) {
            setDayEmissive(matByName.mat_decal_hud, g, 0.35);
            setNightEmissive(matByName.mat_decal_hud, g, 1.2);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const { hipsPivot, lowerTorsoHost, upperTorsoHost, headPivot } = trunk;
    markNamedPart(hipsPivot);
    markNamedPart(trunk.torsoPivot);
    markNamedPart(headPivot);

    // ---- Pelvis & Waist Ironclad Assembly ----
    const pelvisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pelvisW, L.pelvisH, L.pelvisD, 0.045 * S, 2, 2.55), 0.12);
    const pelvisMesh = makeMesh('mech_pelvis', pelvisGeo, matIron);
    pelvisMesh.position.set(0, 0.02 * S, 0);
    hipsPivot.add(pelvisMesh);

    const codpiece = makeMesh('pelvis_front_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S * armorBulk, 0.34 * S, 0.24 * S, 0.038 * S, 2, 2.5, 0.78), 0.12), matArmor);
    codpiece.position.set(0, -0.02 * S, L.pelvisD * 0.42);
    const codRim = makeMesh('pelvis_brass_crest', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.22 * S, 0.07 * S, 0.02 * S, 2, 2.5), 0.10), matBrass);
    codRim.position.set(0, 0.0, L.pelvisD * 0.58);
    const rearBustle = makeMesh('pelvis_rear_guard', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S * armorBulk, 0.26 * S, 0.20 * S, 0.035 * S, 2, 2.55), 0.12), matArmor);
    rearBustle.position.set(0, 0.02 * S, -L.pelvisD * 0.44);
    hipsPivot.add(codpiece, codRim, rearBustle);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skirt = makeMesh(`hip_skirt_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.28 * S, 0.42 * S, 0.028 * S, 2, 2.55), 0.12), matArmor);
        skirt.position.set(sgn * (L.pelvisW * 0.52 + 0.02 * S), -0.02 * S, 0);
        skirt.rotation.z = sgn * 0.14;
        const hipDrumGeo = makeLatheProfile([[0, -0.09 * S], [0.11 * S, -0.09 * S], [0.12 * S, 0], [0.11 * S, 0.09 * S], [0, 0.09 * S]], lodSeg(14, 10));
        hipDrumGeo.rotateZ(Math.PI * 0.5);
        const hipDrum = makeMesh(`hip_drum_${tag}`, hipDrumGeo, matBrass);
        hipDrum.position.set(sgn * L.hipX, 0, 0);
        hipsPivot.add(skirt, hipDrum);
        hipDrumGeo.dispose();
    }

    // ---- Lower Torso Hydraulic Waist Core ----
    const waistCore = makeMesh('waist_hydraulic_core', bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.56, L.torsoH * 0.42, L.torsoD * 0.62, 0.04 * S, 2, 2.5), 0.10), matIron);
    waistCore.position.set(0, L.torsoH * 0.20, 0);
    const waistBelt = makeMesh('waist_brass_belt', bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.68, 0.12 * S, L.torsoD * 0.72, 0.03 * S, 2, 2.55), 0.12), matBrass);
    waistBelt.position.set(0, L.torsoH * 0.12, 0);
    lowerTorsoHost.add(waistCore, waistBelt);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`waist_piston_${tag}`, [sgn * L.torsoW * 0.34, 0.02 * S, 0.14 * S], [sgn * L.torsoW * 0.38, L.torsoH * 0.36, 0.16 * S], [0.034 * S, 0.024 * S], matBrass, { parent: lowerTorsoHost });
    }

    // ---- Upper Torso Ironclad Cuirass & Recessed Cockpit Bay ----
    const torsoHull = markNamedPart(makeMesh(
        'mech_chest_cuirass',
        bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW, L.torsoH * 0.76, L.torsoD, 0.055 * S, 2, 2.55, 1.14), 0.12),
        matArmor
    ));
    torsoHull.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.60), 0);
    upperTorsoHost.add(torsoHull);

    const collarGuard = makeMesh('mech_gorget_collar', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.14 * S, 0.48 * S, 0.032 * S, 2, 2.55), 0.12), matBrass);
    collarGuard.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.96), -0.02 * S);
    const neckGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.145 * S, 0.14 * S], [0, 0.14 * S]], lodSeg(14, 10));
    const neckCol = makeMesh('neck_column', neckGeo, matIron);
    neckCol.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.03 * S), 0);
    upperTorsoHost.add(collarGuard, neckCol);
    neckGeo.dispose();

    // Recessed chest cockpit bay (pilot seat + forward HUD strictly in front of seat)
    const bayY = trunk.toUpperTorsoY(L.torsoH * 0.56);
    const bayZ = L.torsoD * 0.50 - L.chestBayD * 0.36;
    const cockpitBay = makeMesh(
        'chest_cockpit_bay',
        makeRecessedPanel(L.chestBayW, L.chestBayH, L.chestBayD, 0.048 * S, 0.15 * S, 0.014 * S),
        matIron
    );
    cockpitBay.position.set(0, bayY, bayZ);
    upperTorsoHost.add(cockpitBay);

    const seatZ = bayZ - 0.035 * S;
    const pilotSeat = makeMesh('cockpit_pilot_seat', makeRoundedBox(0.24 * S, 0.24 * S, 0.10 * S, 0.024 * S, 2, 2.5), matLeather);
    pilotSeat.position.set(0, bayY - 0.04 * S, seatZ);
    const hudZ = seatZ + 0.05 * S + 0.055 * S;
    const hudConsole = makeMesh('cockpit_hud_console', makeRoundedBox(0.26 * S, 0.13 * S, 0.04 * S, 0.012 * S, 1, 2.5), matBrass);
    hudConsole.position.set(0, bayY - 0.10 * S, hudZ);
    const furnaceCore = makeMesh('chest_furnace_glow', makeRoundedBox(0.22 * S, 0.10 * S, 0.03 * S, 0.01 * S, 1, 2.5), matGlow, false);
    furnaceCore.position.set(0, bayY + 0.11 * S, seatZ + 0.045 * S);
    upperTorsoHost.add(pilotSeat, hudConsole, furnaceCore);
    mountSurfaceDecal('decal_cockpit_hud', hudConsole, matHudDecal, [0.22 * S, 0.095 * S], { face: '+z', surfaceOffset: 0.0045 });

    // Hinged Chest Cockpit / Furnace Hatch (`cockpit_pivot`, opens upward `-X`)
    const cockpitPivot = markNamedPart(mountPivotAtLocal(
        'cockpit_pivot', upperTorsoHost,
        [0, trunk.toUpperTorsoY(L.torsoH * 0.80), L.torsoD * 0.50 + 0.02 * S],
        { role: 'cockpit_hatch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-75, 0] }, defaultOpenRatio: openAmount }
    ));
    const cockpitOffset = makeOffsetGroup(cockpitPivot, 'cockpit_hatch_offset', { rot: [-openAmount * 1.15, 0, 0] });
    const hatchPlate = makeMesh(
        'cockpit_hatch_door',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chestBayW * 0.96, L.chestBayH * 0.94, 0.075 * S, 0.024 * S, 2, 2.55), 0.12),
        matArmor
    );
    hatchPlate.position.set(0, -L.chestBayH * 0.47, 0.025 * S);
    const hatchRim = makeMesh(
        'cockpit_hatch_bezel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chestBayW * 0.72, 0.12 * S, 0.05 * S, 0.018 * S, 2, 2.55), 0.10),
        matBrass
    );
    hatchRim.position.set(0, -L.chestBayH * 0.22, 0.062 * S);
    const hatchSlit = makeMesh('cockpit_furnace_slit', makeRoundedBox(L.chestBayW * 0.56, 0.052 * S, 0.03 * S, 0.01 * S, 1, 2.5), matGlow, false);
    hatchSlit.position.set(0, -L.chestBayH * 0.22, 0.076 * S);
    cockpitOffset.add(hatchPlate, hatchRim, hatchSlit);
    mountSurfaceDecal('decal_chest_insignia', hatchPlate, matUnitDecal, [0.34 * S, 0.17 * S], {
        face: '+z', offsetUV: [0, -0.07 * S], surfaceOffset: 0.005, conformToSurface: 'auto'
    });

    // Front brass pressure gauge mounted on upper-left chest plate
    const chestGaugeGeo = makeLatheProfile([[0, 0], [L.rGauge, 0], [L.rGauge, 0.055 * S], [L.rGauge * 0.88, 0.068 * S], [0, 0.068 * S]], lodSeg(16, 12));
    chestGaugeGeo.rotateX(Math.PI * 0.5);
    const chestGauge = makeMesh('chest_pressure_gauge', chestGaugeGeo, matBrass);
    chestGauge.position.set(L.torsoW * 0.36, trunk.toUpperTorsoY(L.torsoH * 0.82), L.torsoD * 0.46);
    upperTorsoHost.add(chestGauge);
    chestGaugeGeo.dispose();
    mountSurfaceDecal('decal_chest_gauge', chestGauge, matGaugeDecal, [L.rGauge * 1.65, L.rGauge * 1.65], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    // ---- Head: Riveted Diving-Bell Ironclad Helm + Glowing Visor + Asymmetric Periscope ----
    const headCore = makeMesh('mech_head_core', makeVinylHead(L.headH * 0.92, lodSeg(18, 12)), matIron);
    headCore.position.set(0, L.headH * 0.46, 0);
    headPivot.add(headCore);

    const helmCfg = {
        style: 'combat_helm',
        expand: 1.07, crownExpand: 1.09, sideExpand: 1.08, backExpand: 1.06,
        wallThick: 0.036 * S, faceOpenHalfWDeg: 52, faceTopElevDeg: 32, faceBotElevDeg: -18,
        chinGuard: false, browOverhang: 0.024 * S
    };
    const helmShell = markNamedPart(makeMesh('mech_helmet_shell', bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12), matBrass));
    helmShell.position.set(0, L.headH * 0.46, 0);
    const helmVisor = makeMesh('mech_helmet_visor', makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'tactical_armored' }), matGlow, false);
    helmVisor.position.set(0, L.headH * 0.46, 0);
    const chinPlate = makeMesh('mech_chin_guard', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.13 * S, 0.16 * S, 0.028 * S, 2, 2.55), 0.12), matArmor);
    chinPlate.position.set(0, L.headH * 0.16, L.headH * 0.36);
    const crownCapGeo = makeLatheProfile([[0, 0], [0.18 * S, 0], [0.16 * S, 0.06 * S], [0.09 * S, 0.09 * S], [0, 0.095 * S]], lodSeg(16, 12));
    const crownCap = makeMesh('mech_crown_hatch', crownCapGeo, matCopper);
    crownCap.position.set(0, L.headH * 0.92, -0.02 * S);
    headPivot.add(helmShell, helmVisor, chinPlate, crownCap);
    crownCapGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const earGeo = makeLatheProfile([[0, -0.05 * S], [0.12 * S, -0.05 * S], [0.12 * S, 0.04 * S], [0.08 * S, 0.07 * S], [0, 0.07 * S]], lodSeg(14, 10));
        earGeo.rotateZ(sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
        const earDrum = makeMesh(`head_valve_ear_${tag}`, earGeo, matIron);
        earDrum.position.set(sgn * L.headH * 0.48, L.headH * 0.48, -0.02 * S);
        headPivot.add(earDrum);
        earGeo.dispose();
    }

    // Asymmetric Right-Side Brass Rangefinder / Periscope Antenna
    const periscopeStem = makeMesh('head_periscope_mast', makeRoundedBox(0.05 * S, 0.34 * S, 0.06 * S, 0.012 * S, 1, 2.5), matBrass);
    periscopeStem.position.set(-L.headH * 0.50, L.headH * 0.72, -0.04 * S);
    const periscopeLens = makeMesh('head_periscope_optic', makeRoundedBox(0.07 * S, 0.09 * S, 0.13 * S, 0.018 * S, 2, 2.5), matCopper);
    periscopeLens.position.set(-L.headH * 0.50, L.headH * 0.88, 0.02 * S);
    headPivot.add(periscopeStem, periscopeLens);

    // ---- Articulated Pauldrons (`pauldron_l/r_pivot`, strictly clear of head_pivot) ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pPivot = markNamedPart(mountPivotAtLocal(
            `pauldron_${tag}_pivot`, upperTorsoHost,
            [sgn * L.pauldronX, trunk.toUpperTorsoY(L.torsoH * 0.88), 0],
            { role: 'shoulder_pauldron', order: 'XYZ', axes: ['z'], limitsDeg: { z: sgn > 0 ? [-8, 38] : [-38, 8] } }
        ));
        const pShell = makeMesh(
            `pauldron_shell_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S * armorBulk, 0.30 * S, 0.46 * S, 0.055 * S, 2, 2.55, 0.84), 0.12),
            matArmor
        );
        pShell.position.set(sgn * 0.18 * S, 0.02 * S, 0);
        pShell.rotation.z = -sgn * 0.18;
        const pTrim = makeMesh(
            `pauldron_rim_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.35 * S * armorBulk, 0.075 * S, 0.50 * S, 0.022 * S, 2, 2.55), 0.12),
            matBrass
        );
        pTrim.position.set(sgn * 0.19 * S, -0.11 * S, 0);
        pTrim.rotation.z = -sgn * 0.18;
        makeStrutBetween(`pauldron_hinge_${tag}`, [-sgn * 0.04 * S, -0.02 * S, 0], [sgn * 0.12 * S, 0.0, 0], [0.04 * S, 0.04 * S], matIron, { parent: pPivot });
        pPivot.add(pShell, pTrim);

        if (sgn < 0) {
            const cogPts = makeCogPoints(10, 0.14 * S, 0.105 * S, 0.48);
            const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.045 * S, 0.008 * S, { axis: 'x' }), 0.10);
            const cogCrest = makeMesh('pauldron_r_cog_crest', cogGeo, matBrass);
            cogCrest.position.set(-0.34 * S * armorBulk, 0.02 * S, 0);
            pPivot.add(cogCrest);
        } else {
            const ridge = makeMesh('pauldron_l_rivet_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.07 * S, 0.42 * S, 0.018 * S, 2, 2.5), 0.10), matCopper);
            ridge.position.set(0.18 * S, 0.16 * S, 0);
            pPivot.add(ridge);
        }
    }

    // ---- Rear Steam Boiler Backpack, Giant Cogwheel & Twin Articulated Steam Thrusters ----
    const boilerBaseY = trunk.toUpperTorsoY(L.torsoH * 0.56);
    const boilerZ = -L.torsoD * 0.50 - L.boilerD * 0.42;
    const boilerPack = markNamedPart(makeMesh(
        'steam_boiler_pack',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boilerW, L.boilerH, L.boilerD, 0.055 * S, 2, 2.55), 0.12),
        matIron
    ));
    boilerPack.position.set(0, boilerBaseY, boilerZ);
    upperTorsoHost.add(boilerPack);

    const drumGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.175 * S, 0.08 * S], [0.175 * S, 0.56 * S],
        [0.14 * S, 0.64 * S], [0.08 * S, 0.68 * S], [0, 0.69 * S]
    ], lodSeg(18, 12));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const drum = makeMesh(`boiler_drum_${tag}`, drumGeo, matCopper);
        drum.position.set(sgn * L.boilerW * 0.34, boilerBaseY - 0.32 * S, boilerZ - 0.06 * S);
        const strap = makeMesh(`boiler_band_${tag}`, makeRoundedBox(0.38 * S, 0.07 * S, 0.38 * S, 0.018 * S, 2, 2.5), matBrass);
        strap.position.set(sgn * L.boilerW * 0.34, boilerBaseY + 0.02 * S, boilerZ - 0.06 * S);
        upperTorsoHost.add(drum, strap);

        const pipeGeo = makeTaperedTube([
            [sgn * L.boilerW * 0.34, boilerBaseY - 0.24 * S, boilerZ + 0.04 * S],
            [sgn * L.boilerW * 0.44, boilerBaseY - 0.32 * S, boilerZ + 0.16 * S],
            [sgn * L.torsoW * 0.38, boilerBaseY - 0.22 * S, -L.torsoD * 0.36]
        ], 0.036 * S, lodSeg(12, 8), lodSeg(8, 6));
        upperTorsoHost.add(makeMesh(`boiler_conduit_${tag}`, pipeGeo, matBrass));
    }
    drumGeo.dispose();

    const backCogPts = makeCogPoints(12, 0.24 * S, 0.185 * S, 0.46);
    const backCog = makeMesh('boiler_central_cog', bakeConvexEdgeHighlight(makeBeveledExtrude(backCogPts, 0.065 * S, 0.01 * S, { axis: 'z' }), 0.12), matBrass);
    backCog.position.set(0, boilerBaseY + 0.02 * S, boilerZ - L.boilerD * 0.50 - 0.01 * S);
    upperTorsoHost.add(backCog);

    // Twin Articulated Steam-Jet Thrusters (`thruster_l/r_pivot`)
    const nozzleGeo = makeLatheProfile([
        [0, 0], [0.08 * S, 0], [0.09 * S, -0.08 * S], [0.135 * S, -0.24 * S],
        [0.11 * S, -0.24 * S], [0.065 * S, -0.06 * S], [0, -0.06 * S]
    ], lodSeg(16, 12));
    const thrGlowGeo = makeLatheProfile([[0, -0.18 * S], [0.085 * S, -0.18 * S], [0.06 * S, -0.08 * S], [0, -0.08 * S]], lodSeg(12, 8));
    let thrusterLPivot = null;
    let thrusterRPivot = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tPivot = markNamedPart(mountPivotAtLocal(
            `thruster_${tag}_pivot`, upperTorsoHost,
            [sgn * L.boilerW * 0.34, boilerBaseY - L.boilerH * 0.42, boilerZ - 0.08 * S],
            { role: 'thruster_gimbal', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 18] } }
        ));
        const tOffset = makeOffsetGroup(tPivot, `thruster_${tag}_offset`, { rot: [0.34, 0, sgn * 0.10] });
        tOffset.add(makeMesh(`thruster_bell_${tag}`, nozzleGeo, matIron));
        tOffset.add(makeMesh(`thruster_core_${tag}`, thrGlowGeo, matGlow, false));
        addSocket(`thruster_fx_${tag}`, tOffset, [0, -0.25 * S, 0], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });
        if (sgn > 0) thrusterLPivot = tPivot;
        else thrusterRPivot = tPivot;
    }
    nozzleGeo.dispose();
    thrGlowGeo.dispose();

    // Optional Twin Copper Smokestacks + Asymmetric Steam Whistle (`hasBoilerStacks`)
    if (hasBoilerStacks) {
        const stackGeo = makeLatheProfile([
            [0, 0], [L.rStack * 1.15, 0], [L.rStack, 0.14 * S], [L.rStack * 0.92, L.stackH - 0.08 * S],
            [L.rStack * 1.18, L.stackH], [L.rStack * 0.78, L.stackH], [0, L.stackH - 0.06 * S]
        ], lodSeg(16, 12));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const stack = makeMesh(`boiler_smokestack_${tag}`, stackGeo, matCopper);
            stack.position.set(sgn * L.boilerW * 0.34, boilerBaseY + L.boilerH * 0.36, boilerZ - 0.04 * S);
            stack.rotation.z = -sgn * 0.12;
            stack.rotation.x = -0.14;
            const shield = makeMesh(`smokestack_guard_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.rStack * 2.3, L.stackH * 0.52, L.rStack * 2.3, 0.025 * S, 2, 2.5), 0.10), matBrass);
            shield.position.set(sgn * L.boilerW * 0.34, boilerBaseY + L.boilerH * 0.36 + L.stackH * 0.42, boilerZ - 0.09 * S);
            shield.rotation.z = -sgn * 0.12;
            shield.rotation.x = -0.14;
            upperTorsoHost.add(stack, shield);
        }
        stackGeo.dispose();

        // Asymmetric Left Brass Steam Whistle Pipe
        const whistleGeo = makeLatheProfile([[0, 0], [0.045 * S, 0], [0.045 * S, 0.38 * S], [0.062 * S, 0.44 * S], [0, 0.46 * S]], lodSeg(12, 8));
        const whistle = makeMesh('boiler_steam_whistle_l', whistleGeo, matBrass);
        whistle.position.set(L.boilerW * 0.52, boilerBaseY + L.boilerH * 0.42, boilerZ + 0.06 * S);
        whistle.rotation.z = -0.18;
        upperTorsoHost.add(whistle);
        whistleGeo.dispose();
    }

    // ---- Articulated Skinned Arms + Armored Cuffs + Asymmetric Forearm Gear ----
    const armCfg = (sgn) => ({
        upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
        rTop: L.rArmTop, rJoint: L.rArmJoint, rEnd: L.rArmEnd,
        radialSeg: lodSeg(12, 8),
        origin: [sgn * L.shoulderX, trunk.toUpperTorsoY(L.shoulderY), 0],
        restAngleZDeg: sgn * 14, lowerBendXDeg: -14,
        upperBoneName: sgn > 0 ? 'arm_l_pivot' : 'arm_r_pivot',
        lowerBoneName: sgn > 0 ? 'forearm_l_pivot' : 'forearm_r_pivot',
        parent: upperTorsoHost
    });
    const armL = makeSkinnedLimb('arm_l', matIron, armCfg(1));
    const armR = makeSkinnedLimb('arm_r', matIron, armCfg(-1));
    markNamedPart(armL.upperBone);
    markNamedPart(armL.lowerBone);
    markNamedPart(armR.upperBone);
    markNamedPart(armR.lowerBone);
    registerJoint(armL.upperBone, armL.jointSpecs.upper);
    registerJoint(armL.lowerBone, armL.jointSpecs.lower);
    registerJoint(armR.upperBone, armR.jointSpecs.upper);
    registerJoint(armR.lowerBone, armR.jointSpecs.lower);

    const handL = trunk.attachHandPivot('l', armL.lowerBone, armL.endLocalPos);
    const handR = trunk.attachHandPivot('r', armR.lowerBone, armR.endLocalPos);

    for (const [side, sgn, arm, handPiv] of [['l', 1, armL, handL], ['r', -1, armR, handR]]) {
        const upCuff = makeMesh(
            `upper_arm_armor_${side}`,
            bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.16, yEndFrac: 0.84, clearance: 0.018 * S, flareTop: 0.014 * S, flareBot: 0.012 * S }), 0.10),
            matArmor
        );
        arm.upperAttachFrame.add(upCuff);

        const elbowDrumGeo = makeLatheProfile([[0, -0.095 * S], [0.115 * S, -0.095 * S], [0.125 * S, 0], [0.115 * S, 0.095 * S], [0, 0.095 * S]], lodSeg(14, 10));
        elbowDrumGeo.rotateZ(Math.PI * 0.5);
        const elbowDrum = makeMesh(`elbow_drum_${side}`, elbowDrumGeo, matBrass);
        arm.lowerAttachFrame.add(elbowDrum);
        elbowDrumGeo.dispose();

        const foreCuff = makeMesh(
            `forearm_gauntlet_${side}`,
            bakeConvexEdgeHighlight(makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.88, clearance: 0.024 * S, flareTop: 0.018 * S, flareBot: 0.028 * S }), 0.12),
            matArmor
        );
        arm.lowerAttachFrame.add(foreCuff);

        if (side === 'l') {
            const wristGaugeGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.042 * S], [0, 0.042 * S]], lodSeg(14, 10));
            wristGaugeGeo.rotateZ(-Math.PI * 0.5);
            const wristGauge = makeMesh('forearm_l_gauge', wristGaugeGeo, matBrass);
            wristGauge.position.set(L.rArmJoint + 0.04 * S, -L.lowerArmLen * 0.52, 0.02 * S);
            arm.lowerAttachFrame.add(wristGauge);
            wristGaugeGeo.dispose();
            mountSurfaceDecal('decal_wrist_gauge', wristGauge, matGaugeDecal, [0.11 * S, 0.11 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.004 });
        } else {
            const ramFlange = makeMesh('forearm_r_pneumatic_ram', bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.30 * S, 0.14 * S, 0.022 * S, 2, 2.55), 0.12), matCopper);
            ramFlange.position.set(-(L.rArmJoint + 0.055 * S), -L.lowerArmLen * 0.50, 0.02 * S);
            arm.lowerAttachFrame.add(ramFlange);
        }

        const mitten = buildVinylMittenHand(side, handPiv ?? arm.lowerAttachFrame, matBrass, {
            lowerArmLen: L.lowerArmLen,
            isWristPivot: Boolean(handPiv),
            endRestRot: arm.endRestRot,
            scale: S * 1.18
        });
        if (mitten) {
            const knuckle = makeMesh(`hand_knuckle_guard_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.10 * S, 0.14 * S, 0.02 * S, 2, 2.5), 0.10), matIron);
            knuckle.position.set(mitten.gripLocalPos[0] + sgn * 0.035 * S, mitten.gripLocalPos[1] + 0.01 * S, mitten.gripLocalPos[2] + 0.01 * S);
            mitten.host.add(knuckle);
            addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
                accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
                tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
            });
        }
    }

    // ---- Articulated Skinned Legs + Hydraulic Knee Pistons + Dual-Toe Stabilizer Feet ----
    const legCfg = (sgn) => ({
        upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
        rTop: L.rLegTop, rJoint: L.rLegJoint, rEnd: L.rLegEnd,
        radialSeg: lodSeg(14, 10), isLeg: true,
        origin: [sgn * L.hipX, 0, 0],
        restAngleZDeg: 0, lowerBendXDeg: 0,
        upperBoneName: sgn > 0 ? 'leg_l_pivot' : 'leg_r_pivot',
        lowerBoneName: sgn > 0 ? 'shin_l_pivot' : 'shin_r_pivot',
        parent: hipsPivot
    });
    const legL = makeSkinnedLimb('leg_l', matIron, legCfg(1));
    const legR = makeSkinnedLimb('leg_r', matIron, legCfg(-1));
    markNamedPart(legL.upperBone);
    markNamedPart(legL.lowerBone);
    markNamedPart(legR.upperBone);
    markNamedPart(legR.lowerBone);
    registerJoint(legL.upperBone, legL.jointSpecs.upper);
    registerJoint(legL.lowerBone, legL.jointSpecs.lower);
    registerJoint(legR.upperBone, legR.jointSpecs.upper);
    registerJoint(legR.lowerBone, legR.jointSpecs.lower);

    const footL = trunk.attachFootPivot('l', legL.lowerBone, legL.endLocalPos);
    const footR = trunk.attachFootPivot('r', legR.lowerBone, legR.endLocalPos);

    for (const [side, sgn, leg, footPiv] of [['l', 1, legL, footL], ['r', -1, legR, footR]]) {
        const thighArmor = makeMesh(
            `thigh_armor_${side}`,
            bakeConvexEdgeHighlight(makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.14, yEndFrac: 0.86, clearance: 0.022 * S, flareTop: 0.022 * S, flareBot: 0.014 * S }), 0.12),
            matArmor
        );
        leg.upperAttachFrame.add(thighArmor);

        const kneeGuard = makeMesh(`knee_shield_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S * armorBulk, 0.24 * S, 0.16 * S, 0.036 * S, 2, 2.55), 0.12), matBrass);
        kneeGuard.position.set(0, 0.02 * S, L.rLegJoint + 0.055 * S);
        const shinGreave = makeMesh(
            `shin_greave_${side}`,
            bakeConvexEdgeHighlight(makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.88, clearance: 0.026 * S, flareTop: 0.016 * S, flareBot: 0.034 * S }), 0.12),
            matArmor
        );
        leg.lowerAttachFrame.add(kneeGuard, shinGreave);

        // Coupled hydraulic knee actuator (`buildTelescopingPiston`)
        buildTelescopingPiston(
            `knee_piston_${side}`,
            leg.upperAttachFrame, [0, -L.upperLegLen * 0.44, -(L.rLegTop + 0.05 * S)],
            leg.lowerAttachFrame, [0, -L.lowerLegLen * 0.40, -(L.rLegJoint + 0.05 * S)],
            [L.rPistonCyl, L.rPistonRod],
            { cylinder: matIron, rod: matBrass }
        );

        const footHost = footPiv ?? leg.lowerAttachFrame;
        const footBaseY = footPiv ? 0 : -L.lowerLegLen;
        const footGroup = makeGroup(`foot_assembly_${side}`);
        footGroup.position.set(0, footBaseY, 0);

        const ankleCollar = makeMesh(`ankle_collar_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S * armorBulk, 0.10 * S, 0.28 * S, 0.025 * S, 2, 2.55), 0.10), matBrass);
        ankleCollar.position.set(0, 0.03 * S, 0.01 * S);
        const footSole = makeMesh(`foot_chassis_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.soleH, L.footD, 0.032 * S, 2, 2.55), 0.12), matIron);
        footSole.position.set(0, -L.soleH * 0.5, 0.05 * S);

        for (const tSgn of [-1, 1]) {
            const toe = makeMesh(`foot_toe_${side}_${tSgn > 0 ? 'in' : 'out'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S * armorBulk, L.soleH * 0.72, 0.18 * S, 0.024 * S, 2, 2.55), 0.12), matArmor);
            toe.position.set(tSgn * 0.095 * S * armorBulk, -L.soleH * 0.5 + 0.014 * S, L.footD * 0.50 + 0.05 * S);
            footGroup.add(toe);
        }
        const heelSpur = makeMesh(`foot_heel_spur_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S * armorBulk, L.soleH * 0.66, 0.14 * S, 0.022 * S, 2, 2.55), 0.10), matBrass);
        heelSpur.position.set(0, -L.soleH * 0.5 + 0.016 * S, -L.footD * 0.42);

        footGroup.add(ankleCollar, footSole, heelSpur);
        footHost.add(footGroup);
    }

    // ---- Universal & Role-Specific Sockets ----
    addSocket('head_top', headPivot, [0, L.headH * 0.98, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headH * 0.48, headRz: L.headH * 0.48, hairCrownExpand: 1.0 }
    });
    addSocket('back_mount', upperTorsoHost, [0, boilerBaseY, boilerZ - L.boilerD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth: armorBulk, pauldronsTier: 3, shoulderHalfW: L.shoulderX, chestDepth: L.torsoD }
    });
    addSocket('shoulder_mount_r', upperTorsoHost, [-(L.pauldronX + 0.18 * S), trunk.toUpperTorsoY(L.torsoH * 1.02), 0], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });

    // ---- Analytical Physics Colliders ----
    addAutoCollider(hipsPivot, { name: 'col_mech_body', type: 'capsule', parentNode: hipsPivot, layer: 'character' });
    addAutoCollider(upperTorsoHost, { name: 'col_mech_torso', type: 'box', parentNode: upperTorsoHost, layer: 'character' });
    addAutoCollider(headPivot, { name: 'col_mech_head', type: 'sphere', parentNode: headPivot, layer: 'character' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.upperLegLen + L.lowerLegLen + L.soleH).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        }
    });
}