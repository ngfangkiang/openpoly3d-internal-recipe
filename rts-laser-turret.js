// Asset: rts_laser_turret | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Blueprint: Octagonal reinforced plinth + tapered armored shaft + low-profile power capacitor + 360° yaw turret + recoil laser barrels
// Rig: rotary_mechanism (turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot, core_pivot)

export const meta = {
    id: 'rts_laser_turret',
    name: 'RTS Laser Turret',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_turret', 'recoil_barrel', 'energy_weapon', 'night_beacon'],
    sceneTags: ['rts', 'laser', 'turret', 'defense', 'tower', 'scifi', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_blue', options: ['vanguard_blue', 'crimson_syndicate', 'orbital_sand'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        towerHeight: { type: 'number', group: 'proportion', default: 2.4, min: 2.0, max: 3.0, step: 0.2 },
        hasSensorShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Twin-Beam', values: { colorway: 'vanguard_blue', accentColor: '', barrelCount: 2, towerHeight: 2.4, hasSensorShield: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Single Pulse', values: { colorway: 'orbital_sand', accentColor: '', barrelCount: 1, towerHeight: 2.0, hasSensorShield: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Tri-Laser Bastion', values: { colorway: 'crimson_syndicate', accentColor: '', barrelCount: 3, towerHeight: 3.0, hasSensorShield: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Overcharge Mode', values: { colorway: 'vanguard_blue', accentColor: '#00E5FF', barrelCount: 2, towerHeight: 2.6, hasSensorShield: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Tri-Cannon', values: { colorway: 'crimson_syndicate', accentColor: '#FF9E2C', barrelCount: 3, towerHeight: 2.2, hasSensorShield: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['rts_command_center', 'rts_power_generator', 'rts_radar_array', 'rts_supply_depot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_blue', 'crimson_syndicate', 'orbital_sand'], 'vanguard_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelCount = clampInt(options.barrelCount, 1, 3, 2);
    const towerHeight = clamp(options.towerHeight, 2.0, 3.0, 2.4);
    const hasSensorShield = options.hasSensorShield !== undefined ? Boolean(options.hasSensorShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelCount, towerHeight, hasSensorShield, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vanguard_blue: { armor: '#2F6FD6', trim: '#3A414A', stone: '#5E6672', steel: '#B8C4D0', glow: '#00E5FF' },
        crimson_syndicate: { armor: '#C93B4B', trim: '#323740', stone: '#585D66', steel: '#C0C8D2', glow: '#FF3B6B' },
        orbital_sand: { armor: '#C8A878', trim: '#3E4248', stone: '#68645C', steel: '#B6C0C8', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.28 * S;
    const collarH = 0.14 * S;
    const shaftH = Math.max(0.85 * S, (towerHeight - 1.28) * S);
    const slewH = 0.18 * S;
    const yawPivotY = plinthH + collarH + shaftH + slewH - 0.04 * S;

    const L = strictLayout({
        S,
        barrelCount,
        hasSensorShield,
        rPlinth: 1.18 * S,
        plinthH,
        collarH,
        shaftW: 1.16 * S,
        shaftH,
        shaftD: 1.16 * S,
        shaftTaper: 0.88,
        rSlew: 0.56 * S,
        slewH,
        yawPivotY,
        turretW: 1.12 * S,
        turretH: 0.52 * S,
        turretD: 1.24 * S,
        trunnionInnerHalfW: 0.34 * S,
        pitchOffsetY: 0.38 * S,
        pitchOffsetZ: 0.18 * S,
        recoilStartZ: 0.44 * S,
        recoilStroke: 0.20 * S,
        barrelLen: 1.05 * S,
        rBarrel: barrelCount === 1 ? 0.125 * S : (barrelCount === 2 ? 0.095 * S : 0.082 * S),
        rClamp: 0.16 * S,
        rCore: 0.14 * S,
        turretTopLocalY: 0.68 * S,
        muzzleLocalZ: 1.12 * S
    });

    const matStone = makeMat('mat_turret_concrete', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_turret_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_turret_frame', 'secondary_trim', {
        color: pal.trim, roughness: 0.52, metalness: 0.38, hdrMetalness: 0.74
    });
    const matSteel = makeMat('mat_turret_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSlew = makeMat('mat_turret_slew', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matOptic = makeMat('mat_turret_optic', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matEnergy = makeMat('mat_turret_energy', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    registerMaterialEffect(matEnergy, { pulseHz: 1.35, pulseAmpRange: [0.85, 1.15] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_turret_armor) matByName.mat_turret_armor.color.set(p.armor);
        if (matByName.mat_turret_frame) matByName.mat_turret_frame.color.set(p.trim);
        if (matByName.mat_turret_concrete) matByName.mat_turret_concrete.color.set(p.stone);
        if (matByName.mat_turret_steel) matByName.mat_turret_steel.color.set(p.steel);
        if (matByName.mat_turret_slew) matByName.mat_turret_slew.color.set(p.steel);
        if (matByName.mat_turret_energy) {
            matByName.mat_turret_energy.color.set(g);
            setDayEmissive(matByName.mat_turret_energy, g, 0.38);
            setNightEmissive(matByName.mat_turret_energy, g, 1.65);
        }
    });

    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const ang = (Math.PI / 8) + (i * Math.PI) / 4;
        octPts.push([Math.cos(ang) * L.rPlinth, Math.sin(ang) * L.rPlinth]);
    }
    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.03 * S, { axis: 'y', bevelSegments: 2, cornerRadius: 0.06 * S }));
    const plinthMesh = markNamedPart(makeMesh('turret_oct_plinth', plinthGeo, matStone));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const collarPts = octPts.map(([px, pz]) => [px * 0.80, pz * 0.80]);
    const collarGeo = makeBeveledExtrude(collarPts, L.collarH, 0.02 * S, { axis: 'y', bevelSegments: 1, cornerRadius: 0.04 * S });
    const collarMesh = markNamedPart(makeMesh('turret_base_collar', collarGeo, matFrame));
    collarMesh.position.set(0, L.plinthH + L.collarH * 0.5 - 0.015 * S, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.14 * S, 0.36 * S, 0.025 * S, 2, 2.5));
    const boltGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.036 * S], [0.028 * S, 0.048 * S], [0, 0.048 * S]], 8);
    for (let i = 0; i < 4; i++) {
        const a = Math.PI * 0.25 + i * Math.PI * 0.5;
        const pad = makeMesh(`turret_stabilizer_pad_${i + 1}`, padGeo, matFrame);
        pad.position.set(Math.cos(a) * (L.rPlinth * 0.86), 0.07 * S, Math.sin(a) * (L.rPlinth * 0.86));
        pad.rotation.y = -a + Math.PI * 0.5;
        animGroup.add(pad);
        const bolt = makeMesh(`turret_anchor_bolt_${i + 1}`, boltGeo, matSteel);
        bolt.position.set(Math.cos(a) * (L.rPlinth * 0.88), 0.135 * S, Math.sin(a) * (L.rPlinth * 0.88));
        animGroup.add(bolt);
    }
    padGeo.dispose();
    boltGeo.dispose();

    const shaftBaseY = L.plinthH + L.collarH - 0.03 * S;
    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.06 * S, 2, 2.45, L.shaftTaper));
    const shaftMesh = markNamedPart(makeMesh('turret_armored_shaft', shaftGeo, matArmor));
    shaftMesh.position.set(0, shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const buttressGeo = makeRoundedBox(0.18 * S, L.shaftH * 0.68, 0.28 * S, 0.025 * S, 2, 2.5, 0.72);
    for (let i = 0; i < 4; i++) {
        const a = Math.PI * 0.25 + i * Math.PI * 0.5;
        const but = makeMesh(`turret_buttress_${i + 1}`, buttressGeo, matFrame);
        but.position.set(Math.cos(a) * (L.shaftW * 0.54), shaftBaseY + L.shaftH * 0.34, Math.sin(a) * (L.shaftD * 0.54));
        but.rotation.y = -a + Math.PI * 0.5;
        animGroup.add(but);
    }
    buttressGeo.dispose();

    const hatchGeo = makeRecessedPanel(0.56 * S, 0.54 * S, 0.14 * S, 0.06 * S, 0.07 * S, 0.015 * S);
    const hatchMesh = markNamedPart(makeMesh('turret_front_hatch', hatchGeo, matFrame));
    mountOnBounds(hatchMesh, shaftMesh, '+z', 0.018 * S, [0, -L.shaftH * 0.08, 0], animGroup);
    hatchGeo.dispose();

    const matHatchDecal = makeCanvasDecal('mat_turret_hatch_stencil', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: '#1E242E', primaryColor: pal.armor, accentColor: glowHex });
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('LAS-04', w * 0.5, h * 0.56, w * 0.78);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.16, h * 0.72, w * 0.68, 16);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.12, dayEmissive: glowHex, dayEmissiveIntensity: 0.16, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true });
    mountSurfaceDecal('turret_hatch_decal', hatchMesh, matHatchDecal, [0.40 * S, 0.38 * S], { face: '+z', insideRecess: true, surfaceOffset: 0.0045 * S, parent: animGroup });

    const rearVentGeo = makeRecessedPanel(0.58 * S, 0.46 * S, 0.12 * S, 0.055 * S, 0.06 * S, 0.014 * S, { face: '-z' });
    const rearVent = markNamedPart(makeMesh('turret_rear_vent', rearVentGeo, matFrame));
    mountOnBounds(rearVent, shaftMesh, '-z', 0.018 * S, [0, -L.shaftH * 0.06, 0], animGroup);
    rearVentGeo.dispose();

    const louverGeo = makeRoundedBox(0.44 * S, 0.04 * S, 0.06 * S, 0.008 * S, 1, 2.5);
    for (let v = 0; v < 3; v++) {
        const lv = makeMesh(`turret_vent_louver_${v + 1}`, louverGeo, matSteel);
        lv.position.set(0, rearVent.position.y + (v - 1) * 0.11 * S, rearVent.position.z - 0.03 * S);
        lv.rotation.x = 0.25;
        animGroup.add(lv);
    }
    louverGeo.dispose();

    const capBoxH = Math.min(0.46 * S, L.yawPivotY - L.plinthH - 0.26 * S);
    const capBox = markNamedPart(makeMesh('turret_power_capacitor', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, capBoxH, 0.46 * S, 0.03 * S, 2, 2.5)), matFrame));
    capBox.position.set(-L.shaftW * 0.60, L.plinthH + capBoxH * 0.5 - 0.02 * S, -0.18 * S);
    animGroup.add(capBox);

    const capFinGeo = makeRoundedBox(0.05 * S, capBoxH * 0.72, 0.34 * S, 0.008 * S, 1, 2.6);
    for (let f = 0; f < 3; f++) {
        const cf = makeMesh(`turret_cap_fin_${f + 1}`, capFinGeo, matSteel);
        cf.position.set(capBox.position.x - 0.18 * S, capBox.position.y, capBox.position.z + (f - 1) * 0.09 * S);
        animGroup.add(cf);
    }
    capFinGeo.dispose();

    for (const dz of [-0.08 * S, 0.08 * S]) {
        const cableGeo = makeTaperedTube([
            [capBox.position.x + 0.10 * S, capBox.position.y + capBoxH * 0.36, capBox.position.z + dz],
            [capBox.position.x + 0.24 * S, capBox.position.y + capBoxH * 0.52, capBox.position.z + dz],
            [-L.shaftW * 0.40, capBox.position.y + capBoxH * 0.44, capBox.position.z + dz]
        ], 0.036 * S, 8, 8);
        animGroup.add(makeMesh(`turret_power_conduit_${dz > 0 ? 'f' : 'b'}`, cableGeo, matSteel));
        cableGeo.dispose();
    }

    const portFlangeGeo = makeLatheProfile([[0.06 * S, 0], [0.11 * S, 0], [0.11 * S, 0.035 * S], [0.085 * S, 0.035 * S], [0.085 * S, 0.10 * S], [0.06 * S, 0.10 * S]], 12);
    const portFlange = makeMesh('turret_power_port', portFlangeGeo, matSteel);
    portFlange.rotation.z = Math.PI * 0.5;
    portFlange.position.set(capBox.position.x - 0.17 * S, capBox.position.y, capBox.position.z);
    animGroup.add(portFlange);
    portFlangeGeo.dispose();

    const slewBaseGeo = makeLatheProfile([
        [0, 0], [L.rSlew * 1.06, 0], [L.rSlew * 1.06, L.slewH * 0.55],
        [L.rSlew * 0.94, L.slewH * 0.72], [L.rSlew * 0.94, L.slewH], [0, L.slewH]
    ], lodSeg(20, 12));
    const slewBase = markNamedPart(makeMesh('turret_slew_base', slewBaseGeo, matFrame));
    slewBase.position.set(0, shaftBaseY + L.shaftH - 0.04 * S, 0);
    animGroup.add(slewBase);
    slewBaseGeo.dispose();

    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const slewRaceGeo = makeLatheProfile([
        [0, -0.02 * S], [L.rSlew * 0.92, -0.02 * S], [L.rSlew * 0.96, 0.04 * S],
        [L.rSlew * 0.96, 0.12 * S], [L.rSlew * 0.88, 0.15 * S], [0, 0.15 * S]
    ], lodSeg(20, 12));
    turretYawPivot.add(markNamedPart(makeMesh('turret_slew_race', slewRaceGeo, matSlew)));
    slewRaceGeo.dispose();

    const turretBody = markNamedPart(makeMesh('turret_head_body', bakeConvexEdgeHighlight(makeRoundedBox(L.turretW, L.turretH, L.turretD, 0.07 * S, 2, 2.45, 0.92)), matArmor));
    turretBody.position.set(0, 0.34 * S, -0.08 * S);
    turretYawPivot.add(turretBody);

    const turretHood = markNamedPart(makeMesh('turret_top_hood', bakeConvexEdgeHighlight(makeRoundedBox(L.turretW * 0.82, 0.18 * S, L.turretD * 0.76, 0.05 * S, 2, 2.4, 0.84)), matFrame));
    turretHood.position.set(0, 0.60 * S, -0.14 * S);
    turretYawPivot.add(turretHood);

    const matRoofEmblem = makeCanvasDecal('mat_turret_roof_emblem', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', { bgColor: '#1E242E', primaryColor: pal.armor, accentColor: glowHex });
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('turret_roof_emblem', turretHood, matRoofEmblem, [0.34 * S, 0.34 * S], { face: '+y', shape: 'circle', offsetUV: [0, -0.08 * S], surfaceOffset: 0.005 * S, parent: turretYawPivot });

    const bustleMesh = markNamedPart(makeMesh('turret_rear_bustle', bakeConvexEdgeHighlight(makeRoundedBox(L.turretW * 0.74, 0.38 * S, 0.42 * S, 0.045 * S, 2, 2.5)), matFrame));
    bustleMesh.position.set(0, 0.38 * S, -L.turretD * 0.56);
    turretYawPivot.add(bustleMesh);

    const cellGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.24 * S], [0.048 * S, 0.27 * S], [0, 0.27 * S]], 10);
    for (const sgn of [-1, 1]) {
        const cell = makeMesh(`turret_rear_cell_${sgn > 0 ? 'l' : 'r'}`, cellGeo, matEnergy, false);
        cell.position.set(sgn * 0.22 * S, 0.26 * S, -L.turretD * 0.68);
        turretYawPivot.add(cell);
        const sideRib = makeMesh(`turret_side_radiator_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, 0.26 * S, 0.58 * S, 0.015 * S, 1, 2.5), matSteel);
        sideRib.position.set(sgn * (L.turretW * 0.51), 0.36 * S, -0.22 * S);
        turretYawPivot.add(sideRib);
    }
    cellGeo.dispose();

    const coreBezelGeo = new THREE.TorusGeometry(L.rCore * 1.18, 0.028 * S, 8, 16);
    coreBezelGeo.rotateX(Math.PI * 0.5);
    const coreBezel = makeMesh('turret_core_bezel', coreBezelGeo, matSteel);
    coreBezel.position.set(0, 0.69 * S, -0.34 * S);
    turretYawPivot.add(coreBezel);
    coreBezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turretYawPivot, [0, 0.72 * S, -0.34 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = makeLatheProfile([
        [0, -0.06 * S], [L.rCore * 0.72, -0.04 * S], [L.rCore, 0.03 * S],
        [L.rCore * 0.64, 0.11 * S], [0, 0.14 * S]
    ], 8);
    corePivot.add(markNamedPart(makeMesh('turret_plasma_core', coreGeo, matEnergy, false)));
    coreGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.40 * S, 0.52 * S, 0.03 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`turret_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matFrame);
        cheek.position.set(sgn * (L.trunnionInnerHalfW + 0.08 * S), L.pitchOffsetY - 0.04 * S, L.pitchOffsetZ + 0.04 * S);
        turretYawPivot.add(cheek);
    }
    cheekGeo.dispose();

    if (hasSensorShield) {
        const mast = makeMesh('turret_sensor_mast', makeRoundedBox(0.10 * S, 0.38 * S, 0.12 * S, 0.02 * S, 1, 2.5), matFrame);
        mast.position.set(L.turretW * 0.36, 0.76 * S, -0.06 * S);
        const pod = markNamedPart(makeMesh('turret_sensor_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.30 * S, 0.035 * S, 2, 2.4)), matArmor));
        pod.position.set(L.turretW * 0.36, 0.96 * S, 0.02 * S);
        const lensGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.075 * S, 0.04 * S], [0.055 * S, 0.055 * S], [0, 0.055 * S]], 12);
        lensGeo.rotateX(Math.PI * 0.5);
        const lens = makeMesh('turret_sensor_lens', lensGeo, matOptic, false);
        lens.position.set(L.turretW * 0.36, 0.96 * S, 0.16 * S);
        lensGeo.dispose();
        const beacon = makeMesh('turret_sensor_beacon', new THREE.SphereGeometry(0.045 * S, 8, 6), matEnergy, false);
        beacon.position.set(L.turretW * 0.36, 1.10 * S, -0.04 * S);
        turretYawPivot.add(mast, pod, lens, beacon);

        const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.44 * S, 0.46 * S, 0.025 * S, 2, 2.45));
        for (const sgn of [-1, 1]) {
            const sh = makeMesh(`turret_cheek_shield_${sgn > 0 ? 'l' : 'r'}`, shieldGeo, matArmor);
            sh.position.set(sgn * (L.trunnionInnerHalfW + 0.18 * S), L.pitchOffsetY + 0.02 * S, L.pitchOffsetZ + 0.12 * S);
            sh.rotation.y = sgn * 0.16;
            turretYawPivot.add(sh);
        }
        shieldGeo.dispose();
    }

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.pitchOffsetY, L.pitchOffsetZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 10] }
    }));

    const breechMesh = markNamedPart(makeMesh('turret_laser_breech', bakeConvexEdgeHighlight(makeRoundedBox(L.trunnionInnerHalfW * 1.78, 0.34 * S, 0.56 * S, 0.045 * S, 2, 2.5)), matArmor));
    breechMesh.position.set(0, 0, 0.14 * S);
    barrelPitchPivot.add(breechMesh);

    const capGeo = makeLatheProfile([[0, 0], [0.10 * S, 0], [0.10 * S, 0.06 * S], [0.075 * S, 0.08 * S], [0, 0.08 * S]], 12);
    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`turret_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matSteel);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.trunnionInnerHalfW + 0.14 * S), 0, 0);
        barrelPitchPivot.add(cap);
    }
    capGeo.dispose();

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, L.recoilStartZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const barrelOffsets = [];
    if (L.barrelCount === 1) {
        barrelOffsets.push([0, 0]);
    } else if (L.barrelCount === 2) {
        barrelOffsets.push([-0.15 * S, 0], [0.15 * S, 0]);
    } else {
        const clusterR = 0.135 * S;
        for (let b = 0; b < 3; b++) {
            const ang = Math.PI * 0.5 + (b * 2 * Math.PI) / 3;
            barrelOffsets.push([Math.cos(ang) * clusterR, Math.sin(ang) * clusterR]);
        }
    }

    const barrelGeo = makeLatheProfile([
        [0, -0.06 * S], [L.rBarrel * 1.24, -0.06 * S], [L.rBarrel * 1.24, 0.24 * S],
        [L.rBarrel * 1.02, 0.28 * S], [L.rBarrel * 1.02, L.barrelLen * 0.72],
        [L.rBarrel * 1.18, L.barrelLen * 0.76], [L.rBarrel * 1.18, L.barrelLen * 0.94],
        [L.rBarrel * 0.88, L.barrelLen], [0, L.barrelLen]
    ], lodSeg(14, 10));
    barrelGeo.rotateX(Math.PI * 0.5);

    const ringGeo = new THREE.TorusGeometry(L.rBarrel * 1.14, 0.022 * S, 8, 14);
    const tipLensGeo = makeLatheProfile([[0, 0], [L.rBarrel * 0.68, 0], [L.rBarrel * 0.62, 0.045 * S], [0, 0.055 * S]], 10);
    tipLensGeo.rotateX(Math.PI * 0.5);
    const railGeo = makeRoundedBox(L.rBarrel * 0.55, L.rBarrel * 0.45, L.barrelLen * 0.68, 0.012 * S, 1, 2.5);

    for (const [idx, [bx, by]] of barrelOffsets.entries()) {
        const barrel = markNamedPart(makeMesh(`turret_laser_barrel_${idx + 1}`, barrelGeo, matSteel));
        barrel.position.set(bx, by, 0);
        recoilPivot.add(barrel);

        const glowRing = makeMesh(`turret_emitter_coil_${idx + 1}`, ringGeo, matEnergy, false);
        glowRing.position.set(bx, by, L.barrelLen * 0.54);
        recoilPivot.add(glowRing);

        const tipLens = makeMesh(`turret_muzzle_emitter_${idx + 1}`, tipLensGeo, matEnergy, false);
        tipLens.position.set(bx, by, L.barrelLen - 0.01 * S);
        recoilPivot.add(tipLens);

        const topRail = makeMesh(`turret_barrel_shroud_${idx + 1}`, railGeo, matFrame);
        topRail.position.set(bx, by + L.rBarrel * 1.12, L.barrelLen * 0.36);
        recoilPivot.add(topRail);
    }
    barrelGeo.dispose();
    ringGeo.dispose();
    tipLensGeo.dispose();
    railGeo.dispose();

    if (L.barrelCount >= 2) {
        const clampW = L.barrelCount === 2 ? 0.48 * S : 0.42 * S;
        const clampH = L.barrelCount === 2 ? 0.24 * S : 0.40 * S;
        const clampMesh = makeMesh('turret_barrel_clamp', bakeConvexEdgeHighlight(makeRoundedBox(clampW, clampH, 0.14 * S, 0.03 * S, 2, 2.4)), matFrame);
        clampMesh.position.set(0, 0, L.barrelLen * 0.42);
        recoilPivot.add(clampMesh);
    }

    addSocket('turret_muzzle', recoilPivot, [0, 0, L.muzzleLocalZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('roof_mount', turretYawPivot, [0, L.turretTopLocalY, -0.14 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('port_a', animGroup, [capBox.position.x - 0.26 * S, capBox.position.y, capBox.position.z], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinthMesh, shaftMesh, capBox], { name: 'col_turret_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([turretBody, bustleMesh], { name: 'col_turret_head', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider([breechMesh, recoilPivot], { name: 'col_turret_barrel', type: 'capsule', axis: 'z', parentNode: barrelPitchPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}