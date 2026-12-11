// Asset: tactical_wire_saw | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-tactical survival wire saw with tension bow spine, braided carbide saw wire,
// offhand T-handle, optional side-mounted spare wire spool, and skinned paracord lanyard.

export const meta = {
    id: 'tactical_wire_saw',
    name: 'Tactical Wire Saw',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'survival_tool', 'two_handed_optional', 'energy_core'],
    sceneTags: ['tool', 'weapon', 'tactical', 'survival', 'wire_saw', 'military', 'scifi_trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'stealth_od', options: ['stealth_od', 'desert_tan', 'rescue_orange'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        sawLength: { type: 'number', group: 'proportion', default: 0.58, min: 0.44, max: 0.74, step: 0.06 },
        hasSpareSpool: { type: 'boolean', group: 'structure', default: true },
        hasParacordLanyard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spec-Ops Olive', values: { finish: 'stealth_od', accentColor: '', sawLength: 0.58, hasSpareSpool: true, hasParacordLanyard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ultralight Pocket Saw', values: { finish: 'desert_tan', accentColor: '', sawLength: 0.44, hasSpareSpool: false, hasParacordLanyard: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Rescue Cutter', values: { finish: 'rescue_orange', accentColor: '', sawLength: 0.74, hasSpareSpool: true, hasParacordLanyard: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night-Ops Tritium', values: { finish: 'stealth_od', accentColor: '#00E5FF', sawLength: 0.62, hasSpareSpool: true, hasParacordLanyard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Field Stripped Tan', values: { finish: 'desert_tan', accentColor: '#FF9E2C', sawLength: 0.52, hasSpareSpool: false, hasParacordLanyard: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_combat_knife', 'survival_field_canteen', 'molle_utility_pouch', 'tactical_flare_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeRecessedPanel,
        makeTaperedTube, makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['stealth_od', 'desert_tan', 'rescue_orange'], 'stealth_od');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const sawLength = clamp(options.sawLength, 0.44, 0.74, 0.58);
    const hasSpareSpool = options.hasSpareSpool !== undefined ? Boolean(options.hasSpareSpool) : true;
    const hasParacordLanyard = options.hasParacordLanyard !== undefined ? Boolean(options.hasParacordLanyard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, sawLength, hasSpareSpool, hasParacordLanyard, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic', hostRoleTrack: 'scifi_trooper' });

    const PALETTES = {
        stealth_od: { frame: '#4A5643', darkMetal: '#2E343B', steel: '#C2CDD8', brass: '#D4A24C', grip: '#2B2F36', paracord: '#5D6B4F', glow: '#39FF88' },
        desert_tan: { frame: '#B59B78', darkMetal: '#3C3732', steel: '#C6CED6', brass: '#CFA049', grip: '#3A322B', paracord: '#8E7354', glow: '#FF9E2C' },
        rescue_orange: { frame: '#D95D2B', darkMetal: '#2D3239', steel: '#CFD8E2', brass: '#E0B152', grip: '#262A30', paracord: '#C94420', glow: '#00E5FF' }
    };
    const pal = PALETTES[finish] || PALETTES.stealth_od;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.22 * S,
        rGrip: 0.025 * S,
        sawLen: sawLength * S,
        bowDepth: 0.165 * S,
        wireZ: 0.056 * S,
        frameThickX: 0.056 * S,
        spineThickX: 0.042 * S,
        rWireStrand: 0.0062 * S,
        rTooth: 0.0135 * S,
        rSpool: 0.058 * S,
        rKnob: 0.024 * S
    });

    const matFrame = makeMat('mat_saw_frame', 'primary_surface', { color: pal.frame, roughness: 0.42, metalness: 0.36, hdrMetalness: 0.72, microKind: 'panel_lines' });
    const matDarkMetal = makeMat('mat_saw_dark_metal', 'metal_hardware', { color: pal.darkMetal, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
    const matSteel = makeMat('mat_saw_steel', 'metal_hardware', { color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
    const matBrass = makeMat('mat_saw_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matGrip = makeMat('mat_saw_grip', 'secondary_trim', { color: pal.grip, roughness: 0.82, metalness: 0.04, microKind: 'knurled_grip' });
    const matParacord = makeMat('mat_saw_paracord', 'cloth_accent', { color: pal.paracord, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matTritium = makeMat('mat_saw_tritium', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.stealth_od;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_saw_frame) matByName.mat_saw_frame.color.set(p.frame);
        if (matByName.mat_saw_dark_metal) matByName.mat_saw_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_saw_grip) matByName.mat_saw_grip.color.set(p.grip);
        if (matByName.mat_saw_paracord) matByName.mat_saw_paracord.color.set(p.paracord);
        if (matByName.mat_saw_tritium) {
            matByName.mat_saw_tritium.color.set(g);
            setDayEmissive(matByName.mat_saw_tritium, g, 0.35);
            setNightEmissive(matByName.mat_saw_tritium, g, 1.55);
        }
    });

    // 1. Primary Ergonomic Tactical Grip & Knuckle Guard (centered at [0, 0, 0])
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matDarkMetal, gem: matTritium }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'saw_primary_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const guardCurveGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [0, gripRes.topY + 0.006 * S, 0.018 * S],
        [0, gripRes.topY - 0.016 * S, 0.072 * S],
        [0, 0, 0.078 * S],
        [0, gripRes.pommelBottomY + 0.024 * S, 0.068 * S],
        [0, gripRes.pommelBottomY + 0.014 * S, 0.010 * S]
    ], [0.014 * S, 0.013 * S, 0.012 * S, 0.013 * S, 0.014 * S], 16, 8, { profile: 'd_trim', aspect: 1.35, normalHint: [0, 0, 1] }), 0.12);
    const knuckleGuard = markNamedPart(makeMesh('saw_knuckle_guard', guardCurveGeo, matFrame));
    animGroup.add(knuckleGuard);
    guardCurveGeo.dispose();

    // 2. Lower Bolster, Recessed Side Bays & Stencil Decal
    const lowerY = gripRes.topY + 0.024 * S;
    const upperY = lowerY + L.sawLen;
    const midY = (lowerY + upperY) * 0.5;

    const lowerBolsterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.088 * S, -0.028 * S],
        [0.078 * S, -0.024 * S],
        [0.084 * S, 0.028 * S],
        [0.036 * S, 0.046 * S],
        [-0.056 * S, 0.044 * S],
        [-0.098 * S, 0.012 * S]
    ], L.frameThickX, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const lowerBolster = markNamedPart(makeMesh('saw_lower_bolster', lowerBolsterGeo, matFrame));
    lowerBolster.position.set(0, lowerY, 0);
    animGroup.add(lowerBolster);
    lowerBolsterGeo.dispose();

    for (const sx of [-1, 1]) {
        const bayGeo = makeRecessedPanel(0.014 * S, 0.038 * S, 0.096 * S, 0.007 * S, 0.007 * S, 0.003 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const bay = makeMesh(`lower_bolster_bay_${sx > 0 ? 'l' : 'r'}`, bayGeo, matDarkMetal);
        bay.position.set(sx * (L.frameThickX * 0.5 + 0.002 * S), lowerY + 0.006 * S, -0.004 * S);
        animGroup.add(bay);
        bayGeo.dispose();
    }

    const stencilMat = makeCanvasDecal('mat_saw_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E2328';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#E8EEF4';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('WS-09 TAC', w * 0.5, h * 0.38, w - 36);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('CARBIDE // 800N', w * 0.5, h * 0.72, w - 36);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.25 });
    mountSurfaceDecal('saw_bolster_stencil', lowerBolster, stencilMat, [0.082 * S, 0.038 * S], {
        face: '+x', surfaceOffset: 0.010 * S, offsetUV: [-0.004 * S, 0.006 * S], parent: animGroup
    });

    // 3. Tritium Tactical Status Core (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, lowerY + 0.044 * S, -0.022 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.019 * S, 0)), 0.12);
    corePivot.add(makeMesh('saw_tritium_core', coreGeo, matTritium, false));
    coreGeo.dispose();

    const cageGeo = new THREE.TorusGeometry(0.025 * S, 0.0045 * S, 6, 12);
    const coreCage = makeMesh('saw_tritium_cage', cageGeo, matDarkMetal);
    coreCage.position.set(0, lowerY + 0.044 * S, -0.022 * S);
    coreCage.rotation.y = Math.PI * 0.5;
    animGroup.add(coreCage);
    cageGeo.dispose();

    // 4. CNC Tactical Tension Bow Spine (-Z) & Bracing Struts
    const spineProfile = [
        [-0.068 * S, lowerY + 0.010 * S],
        [-L.bowDepth, lowerY + 0.072 * S],
        [-L.bowDepth - 0.010 * S, midY],
        [-L.bowDepth, upperY - 0.072 * S],
        [-0.068 * S, upperY - 0.010 * S],
        [-0.044 * S, upperY - 0.032 * S],
        [-L.bowDepth + 0.036 * S, upperY - 0.090 * S],
        [-L.bowDepth + 0.028 * S, midY],
        [-L.bowDepth + 0.036 * S, lowerY + 0.090 * S],
        [-0.044 * S, lowerY + 0.032 * S]
    ];
    const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spineProfile, L.spineThickX, 0.007 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.14);
    const spineArch = markNamedPart(makeMesh('saw_tension_spine', spineGeo, matDarkMetal));
    animGroup.add(spineArch);
    spineGeo.dispose();

    // Spine tactile bumper & picatinny-style notches along back (-Z) for back_34 richness
    const bumperH = Math.max(0.14 * S, L.sawLen * 0.42);
    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spineThickX * 1.18, bumperH, 0.028 * S, 0.008 * S, 2, 2.4));
    const spineBumper = markNamedPart(makeMesh('saw_spine_bumper', bumperGeo, matGrip));
    spineBumper.position.set(0, midY, -L.bowDepth - 0.012 * S);
    animGroup.add(spineBumper);
    bumperGeo.dispose();

    for (let i = -2; i <= 2; i++) {
        const ribGeo = makeRoundedBox(L.spineThickX * 1.30, 0.010 * S, 0.014 * S, 0.003 * S, 2, 2.2);
        const rib = makeMesh(`saw_spine_rib_${i + 2}`, ribGeo, matFrame);
        rib.position.set(0, midY + i * (bumperH * 0.18), -L.bowDepth - 0.022 * S);
        animGroup.add(rib);
        ribGeo.dispose();
    }

    // Twin diagonal truss struts bracing lower & upper arch knees
    const lowerStrut = makeStrutBetween('saw_lower_brace', [0, lowerY + 0.020 * S, -0.028 * S], [0, lowerY + 0.096 * S, -L.bowDepth + 0.022 * S], [0.011 * S, 0.010 * S], matSteel, { embed: 0.016 * S, radialSeg: 8, parent: animGroup });
    const upperStrut = makeStrutBetween('saw_upper_brace', [0, upperY - 0.020 * S, -0.028 * S], [0, upperY - 0.096 * S, -L.bowDepth + 0.022 * S], [0.011 * S, 0.010 * S], matSteel, { embed: 0.016 * S, radialSeg: 8, parent: animGroup });
    markNamedPart(lowerStrut);
    markNamedPart(upperStrut);

    // 5. Upper Tensioner Yoke, Brass Tension Knob & Offhand T-Handle
    const upperYokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.088 * S, -0.032 * S],
        [0.078 * S, -0.028 * S],
        [0.082 * S, 0.026 * S],
        [0.028 * S, 0.044 * S],
        [-0.064 * S, 0.042 * S],
        [-0.096 * S, 0.008 * S]
    ], L.frameThickX, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const upperYoke = markNamedPart(makeMesh('saw_upper_yoke', upperYokeGeo, matFrame));
    upperYoke.position.set(0, upperY, 0);
    animGroup.add(upperYoke);
    upperYokeGeo.dispose();

    // Knurled Brass Tension Knob on top of upper yoke (+Z side aligned with wire)
    const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.011 * S, 0],
        [0.011 * S, 0.018 * S],
        [L.rKnob, 0.022 * S],
        [L.rKnob, 0.046 * S],
        [L.rKnob * 0.78, 0.054 * S],
        [0, 0.054 * S]
    ], 14), 0.12);
    const tensionKnob = markNamedPart(makeMesh('saw_tension_knob', knobGeo, matBrass));
    tensionKnob.position.set(0, upperY + 0.022 * S, L.wireZ);
    animGroup.add(tensionKnob);
    knobGeo.dispose();

    // Upper Offhand Tactical T-Handle (grip_offhand)
    const offhandY = upperY + 0.086 * S;
    const offhandZ = -0.036 * S;
    const tBarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.072 * S],
        [0.019 * S, -0.072 * S],
        [0.022 * S, -0.058 * S],
        [0.018 * S, -0.018 * S],
        [0.021 * S, 0],
        [0.018 * S, 0.018 * S],
        [0.022 * S, 0.058 * S],
        [0.019 * S, 0.072 * S],
        [0, 0.072 * S]
    ], 14), 0.10);
    const offhandBar = markNamedPart(makeMesh('saw_offhand_t_handle', tBarGeo, matGrip));
    offhandBar.position.set(0, offhandY, offhandZ);
    offhandBar.rotation.z = -Math.PI * 0.5;
    animGroup.add(offhandBar);
    tBarGeo.dispose();

    for (const sx of [-1, 1]) {
        makeStrutBetween(`saw_offhand_arm_${sx > 0 ? 'l' : 'r'}`, [sx * 0.016 * S, upperY + 0.018 * S, offhandZ], [sx * 0.048 * S, offhandY, offhandZ], [0.0085 * S, 0.0085 * S], matDarkMetal, { embed: 0.016 * S, radialSeg: 8, parent: animGroup });
        const endCapGeo = makeLatheProfile([[0, 0], [0.017 * S, 0], [0.019 * S, 0.010 * S], [0.013 * S, 0.016 * S], [0, 0.016 * S]], 10);
        const cap = makeMesh(`saw_offhand_cap_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matBrass);
        cap.position.set(sx * 0.070 * S, offhandY, offhandZ);
        cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(cap);
        endCapGeo.dispose();
    }

    // 6. Braided Serrated Carbide Wire Saw (+Z cutting edge)
    const crimpBotY = lowerY + 0.016 * S;
    const crimpTopY = upperY - 0.016 * S;
    const wireStartY = crimpBotY + 0.036 * S;
    const wireEndY = crimpTopY - 0.036 * S;

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.016 * S, 0],
        [0.017 * S, 0.018 * S],
        [0.013 * S, 0.032 * S],
        [0.011 * S, 0.046 * S],
        [0, 0.046 * S]
    ], 12), 0.12);
    const lowerFerrule = markNamedPart(makeMesh('saw_lower_crimp_ferrule', ferruleGeo, matBrass));
    lowerFerrule.position.set(0, crimpBotY, L.wireZ);
    animGroup.add(lowerFerrule);

    const upperFerrule = markNamedPart(makeMesh('saw_upper_crimp_ferrule', ferruleGeo, matBrass));
    upperFerrule.position.set(0, crimpTopY, L.wireZ);
    upperFerrule.rotation.x = Math.PI;
    animGroup.add(upperFerrule);
    ferruleGeo.dispose();

    const shackleGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
    for (const [idx, sy] of [[0, lowerY + 0.022 * S], [1, upperY - 0.022 * S]]) {
        const shackle = makeMesh(`saw_swivel_shackle_${idx}`, shackleGeo, matSteel);
        shackle.position.set(0, sy, L.wireZ);
        shackle.rotation.y = Math.PI * 0.5;
        animGroup.add(shackle);
    }
    shackleGeo.dispose();

    // Twin intertwined helical steel wire strands embedding deeply into both ferrules
    const strandPtsA = [];
    const strandPtsB = [];
    const wireSteps = 22;
    const twistTurns = Math.round(sawLength * 11);
    const helixAmp = 0.0042 * S;
    for (let i = 0; i <= wireSteps; i++) {
        const t = i / wireSteps;
        const py = (wireStartY - 0.018 * S) + t * ((wireEndY + 0.018 * S) - (wireStartY - 0.018 * S));
        const ang = t * twistTurns * Math.PI * 2;
        const env = Math.sin(t * Math.PI);
        const rad = helixAmp * (0.25 + 0.75 * env);
        strandPtsA.push([Math.cos(ang) * rad, py, L.wireZ + Math.sin(ang) * rad]);
        strandPtsB.push([-Math.cos(ang) * rad, py, L.wireZ - Math.sin(ang) * rad]);
    }
    const strandAGeo = makeTaperedTube(strandPtsA, L.rWireStrand, 24, 6, { profile: 'round' });
    const strandBGeo = makeTaperedTube(strandPtsB, L.rWireStrand, 24, 6, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('saw_braided_wire_a', strandAGeo, matSteel)));
    animGroup.add(markNamedPart(makeMesh('saw_braided_wire_b', strandBGeo, matDarkMetal)));
    strandAGeo.dispose();
    strandBGeo.dispose();

    // Chunky Carbide Cutting Teeth Beads along the wire
    const toothCount = Math.max(7, Math.min(13, Math.round(sawLength * 15)));
    const toothGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.010 * S],
        [0.008 * S, -0.010 * S],
        [L.rTooth, -0.002 * S],
        [L.rTooth * 1.08, 0.003 * S],
        [0.008 * S, 0.010 * S],
        [0, 0.010 * S]
    ], 6)), 0.16);
    for (let i = 0; i < toothCount; i++) {
        const frac = (i + 0.5) / toothCount;
        const ty = wireStartY + 0.018 * S + frac * (wireEndY - wireStartY - 0.036 * S);
        const tooth = makeMesh(`saw_carbide_tooth_${i}`, toothGeo, i % 2 === 0 ? matSteel : matBrass);
        tooth.position.set(0, ty, L.wireZ);
        tooth.rotation.y = (i % 2) * (Math.PI / 6);
        animGroup.add(tooth);
    }
    toothGeo.dispose();

    // Domed Hex Bolts on Bolster & Upper Yoke
    const boltGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const [tag, by, bz] of [
            ['lb_f', lowerY + 0.004 * S, 0.044 * S],
            ['lb_b', lowerY + 0.004 * S, -0.056 * S],
            ['uy_f', upperY - 0.004 * S, 0.044 * S],
            ['uy_b', upperY - 0.004 * S, -0.056 * S]
        ]) {
            const bolt = makeMesh(`saw_bolt_${tag}_${sx > 0 ? 'l' : 'r'}`, boltGeo, matSteel);
            bolt.position.set(sx * (L.frameThickX * 0.50), by, bz);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // 7. Asymmetric Side Hardware: MOLLE Belt Clip (-X) & Optional Spare Wire Spool (+X)
    const clipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.014 * S, -0.068 * S],
        [0.014 * S, -0.068 * S],
        [0.018 * S, 0.056 * S],
        [0.008 * S, 0.072 * S],
        [-0.008 * S, 0.072 * S],
        [-0.018 * S, 0.056 * S]
    ], 0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.10);
    const beltClip = markNamedPart(makeMesh('saw_molle_clip', clipGeo, matDarkMetal));
    beltClip.position.set(-(L.spineThickX * 0.5 + 0.010 * S), midY, -L.bowDepth + 0.012 * S);
    beltClip.rotation.y = -Math.PI * 0.5;
    animGroup.add(beltClip);
    clipGeo.dispose();

    if (hasSpareSpool) {
        const spoolZ = -L.bowDepth + 0.014 * S;
        const spoolX = L.spineThickX * 0.5 + 0.020 * S;

        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.052 * S, 0.052 * S, 0.008 * S, 2, 2.4));
        const spoolBracket = makeMesh('saw_spool_bracket', bracketGeo, matDarkMetal);
        spoolBracket.position.set(L.spineThickX * 0.35, midY, spoolZ);
        animGroup.add(spoolBracket);
        bracketGeo.dispose();

        const spoolDrumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rSpool, 0],
            [L.rSpool, 0.009 * S],
            [L.rSpool * 0.64, 0.011 * S],
            [L.rSpool * 0.64, 0.034 * S],
            [L.rSpool, 0.036 * S],
            [L.rSpool, 0.045 * S],
            [0, 0.045 * S]
        ], 16), 0.12);
        const spoolDrum = markNamedPart(makeMesh('saw_spare_spool', spoolDrumGeo, matFrame));
        spoolDrum.position.set(spoolX, midY, spoolZ);
        spoolDrum.rotation.z = -Math.PI * 0.5;
        animGroup.add(spoolDrum);
        spoolDrumGeo.dispose();

        const coilGeo = new THREE.TorusGeometry(L.rSpool * 0.78, 0.0052 * S, 6, 16);
        for (let c = 0; c < 3; c++) {
            const coil = makeMesh(`saw_spool_wire_coil_${c}`, coilGeo, c === 1 ? matDarkMetal : matSteel);
            coil.position.set(spoolX + (0.015 + c * 0.008) * S, midY, spoolZ);
            coil.rotation.y = Math.PI * 0.5;
            animGroup.add(coil);
        }
        coilGeo.dispose();

        const spoolKnobGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.012 * S], [0.012 * S, 0.018 * S], [0, 0.018 * S]], 12);
        const spoolKnob = makeMesh('saw_spool_lock_nut', spoolKnobGeo, matBrass);
        spoolKnob.position.set(spoolX + 0.042 * S, midY, spoolZ);
        spoolKnob.rotation.z = -Math.PI * 0.5;
        animGroup.add(spoolKnob);
        spoolKnobGeo.dispose();

        const spoolCapMat = makeCanvasDecal('mat_saw_spool_dial', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#20252C';
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = pal.brass;
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 34px monospace';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('SPARE', w * 0.5, h * 0.36, w * 0.65);
            ctx2d.fillStyle = '#E8EEF4';
            ctx2d.font = 'bold 28px monospace';
            ctx2d.fillText('3.0M', w * 0.5, h * 0.66, w * 0.65);
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.25 });
        mountSurfaceDecal('saw_spool_cap_decal', spoolDrum, spoolCapMat, [L.rSpool * 1.45, L.rSpool * 1.45], {
            face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // 8. Optional Skinned Paracord Lanyard & Brass Toggle Bead (tassel_pivot)
    if (hasParacordLanyard) {
        const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
        const lanyardRing = makeMesh('saw_lanyard_ring', ringGeo, matSteel);
        lanyardRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
        animGroup.add(lanyardRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const lanyard = makeSkinnedTube('saw_paracord_lanyard', [
            [0, 0, 0],
            [0.010 * S, -0.062 * S, -0.012 * S],
            [0.016 * S, -0.132 * S, -0.018 * S]
        ], [0.009 * S, 0.010 * S, 0.008 * S], matParacord, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'round'
        });
        for (const b of lanyard.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }

        const beadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.014 * S],
            [0.012 * S, -0.014 * S],
            [0.015 * S, -0.005 * S],
            [0.012 * S, 0],
            [0.015 * S, 0.005 * S],
            [0.012 * S, 0.014 * S],
            [0, 0.014 * S]
        ], 10), 0.12);
        const toggleBead = makeMesh('saw_lanyard_toggle_bead', beadGeo, matBrass);
        toggleBead.position.set(...lanyard.tipLocalPos);
        lanyard.tipBone.add(toggleBead);
        beadGeo.dispose();
    }

    // 9. Sockets & Analytical Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, offhandY, offhandZ], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, upperY + 0.082 * S, L.wireZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_tactical_wire_saw_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}