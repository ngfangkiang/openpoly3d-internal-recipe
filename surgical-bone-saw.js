// Asset: surgical_bone_saw | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center

export const meta = {
    id: 'surgical_bone_saw',
    name: 'Surgical Bone Saw',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'surgical_tool', 'energy_core'],
    sceneTags: ['weapon', 'saw', 'bone_saw', 'surgical', 'medical', 'clinical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'clinical_steel', options: ['clinical_steel', 'vintage_brass', 'tactical_black'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.62, min: 0.48, max: 0.80, step: 0.04 },
        hasTensionBow: { type: 'boolean', group: 'structure', default: true },
        hasWristStrap: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Osteotomy Saw', values: { finish: 'clinical_steel', accentColor: '', bladeLength: 0.62, hasTensionBow: true, hasWristStrap: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Field Satterlee Saw', values: { finish: 'clinical_steel', accentColor: '', bladeLength: 0.48, hasTensionBow: false, hasWristStrap: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Vintage Bow Saw', values: { finish: 'vintage_brass', accentColor: '', bladeLength: 0.80, hasTensionBow: true, hasWristStrap: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Sterile Night Bio-Saw', values: { finish: 'tactical_black', accentColor: '#00E5FF', bladeLength: 0.66, hasTensionBow: true, hasWristStrap: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Brass Capital Saw', values: { finish: 'vintage_brass', accentColor: '#FF9E2C', bladeLength: 0.56, hasTensionBow: false, hasWristStrap: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['surgical_scalpel_blade', 'field_medic_kit', 'vintage_operating_lamp', 'sterile_instrument_tray'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['clinical_steel', 'vintage_brass', 'tactical_black'], 'clinical_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.48, 0.80, 0.62);
    const hasTensionBow = options.hasTensionBow !== undefined ? Boolean(options.hasTensionBow) : true;
    const hasWristStrap = options.hasWristStrap !== undefined ? Boolean(options.hasWristStrap) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, bladeLength, hasTensionBow, hasWristStrap, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: finish === 'vintage_brass' ? 'epic' : 'rare'
    });

    const PALETTES = {
        clinical_steel: { blade: '#DCE4EC', frame: '#B2C0CE', core: '#323A45', grip: '#2D4854', strap: '#2E8B7E', accent: '#D4A24C', glow: '#00E5FF' },
        vintage_brass: { blade: '#CFD7DF', frame: '#D4A24C', core: '#3A312A', grip: '#6E4726', strap: '#A83844', accent: '#E2C285', glow: '#FF9E2C' },
        tactical_black: { blade: '#9BA6B4', frame: '#434B56', core: '#22262E', grip: '#2A2E35', strap: '#3B5C78', accent: '#B8C4D0', glow: '#00E5FF' }
    };
    const pal = PALETTES[finish] || PALETTES.clinical_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const toothCount = Math.max(7, Math.min(12, Math.round(bladeLength * 14)));
    const L = strictLayout({
        S,
        gripLen: 0.21 * S,
        rGrip: 0.024 * S,
        bolsterW: 0.145 * S,
        bolsterH: 0.092 * S,
        bolsterThickX: 0.058 * S,
        bladeLen: bladeLength * S,
        bladeEdgeZ: 0.056 * S,
        spineBackZ: 0.042 * S,
        bladeThickX: 0.024 * S,
        toothDepth: 0.022 * S,
        toothCount,
        spineThickX: 0.042 * S,
        bowBackZ: 0.138 * S,
        rBolt: 0.0105 * S,
        rTension: 0.018 * S,
        rRing: 0.020 * S
    });

    const matBlade = makeMat('mat_saw_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matFrame = makeMat('mat_saw_frame', 'metal_hardware', { color: pal.frame, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_saw_core', 'metal_hardware', { color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82 });
    const matAccent = makeMat('mat_saw_accent', 'metal_hardware', { color: pal.accent, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matGrip = makeMat('mat_saw_grip', 'secondary_trim', { color: pal.grip, roughness: 0.76, metalness: 0.03, microKind: 'knurled_grip' });
    const matStrap = makeMat('mat_saw_strap', 'cloth_accent', { color: pal.strap, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlow = makeMat('mat_saw_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.clinical_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_saw_blade) matByName.mat_saw_blade.color.set(p.blade);
        if (matByName.mat_saw_frame) matByName.mat_saw_frame.color.set(p.frame);
        if (matByName.mat_saw_core) matByName.mat_saw_core.color.set(p.core);
        if (matByName.mat_saw_accent) matByName.mat_saw_accent.color.set(p.accent);
        if (matByName.mat_saw_grip) matByName.mat_saw_grip.color.set(p.grip);
        if (matByName.mat_saw_strap) matByName.mat_saw_strap.color.set(p.strap);
        if (matByName.mat_saw_glow) {
            matByName.mat_saw_glow.color.set(g);
            setDayEmissive(matByName.mat_saw_glow, g, 0.30);
            setNightEmissive(matByName.mat_saw_glow, g, 1.45);
        }
    });

    // 1. Ergonomic Surgical Grip centered strictly at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matFrame, gem: matGlow }, {
        scale: S, length: L.gripLen, radius: L.rGrip,
        wrapStyle: finish === 'vintage_brass' ? 'ribbed_wood' : 'knurled_tactical',
        name: 'saw_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Finger-choil guard rail looping along +Z side of grip
    const guardY = gripRes.topY + 0.022 * S;
    const choilGeo = makeTaperedTube([
        [0, gripRes.pommelBottomY + 0.036 * S, 0.022 * S],
        [0, -0.020 * S, 0.072 * S],
        [0, 0.055 * S, 0.078 * S],
        [0, guardY + 0.008 * S, 0.044 * S]
    ], [0.011 * S, 0.013 * S, 0.013 * S, 0.012 * S], 14, 8, { profile: 'd_trim', normalHint: [0, 0, 1] });
    const choilMesh = markNamedPart(makeMesh('saw_finger_guard', choilGeo, matFrame));
    animGroup.add(choilMesh);
    choilGeo.dispose();

    // 2. Sculpted Surgical Bolster & Tang Clamp
    const bolsterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.bolsterW * 0.56, -0.026 * S],
        [L.bolsterW * 0.52, -0.022 * S],
        [L.bolsterW * 0.62, 0.018 * S],
        [L.bolsterW * 0.44, 0.054 * S],
        [-L.bolsterW * 0.38, 0.058 * S],
        [-L.bolsterW * 0.68, 0.020 * S]
    ], L.bolsterThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const bolsterMesh = markNamedPart(makeMesh('saw_bolster', bolsterGeo, matCore));
    bolsterMesh.position.set(0, guardY, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bolsterThickX * 0.88, 0.082 * S, 0.108 * S, 0.012 * S, 2, 2.5));
    const clampMesh = markNamedPart(makeMesh('saw_blade_clamp', clampGeo, matFrame));
    clampMesh.position.set(0, guardY + 0.068 * S, 0.004 * S);
    animGroup.add(clampMesh);
    clampGeo.dispose();

    // Oversized surgical bolster rivets (both +X and -X sides)
    const rivetGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);
    for (const sx of [-1, 1]) {
        for (const [idx, zPos] of [-0.036 * S, 0.036 * S].entries()) {
            const riv = makeMesh(`bolster_rivet_${sx > 0 ? 'l' : 'r'}_${idx}`, rivetGeo, matAccent);
            riv.position.set(sx * (L.bolsterThickX * 0.48), guardY + 0.068 * S, zPos);
            animGroup.add(riv);
        }
    }

    // 3. Bio-Status Sterility Indicator Core (core_pivot)
    const bezelGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.026 * S, 0.010 * S], [0.020 * S, 0.016 * S], [0, 0.016 * S]
    ], 12);
    bezelGeo.rotateZ(-Math.PI * 0.5);
    const coreBezel = makeMesh('saw_core_bezel', bezelGeo, matAccent);
    coreBezel.position.set(L.bolsterThickX * 0.42, guardY + 0.012 * S, -0.018 * S);
    animGroup.add(coreBezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.bolsterThickX * 0.56, guardY + 0.012 * S, -0.018 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
    corePivot.add(makeMesh('saw_sterile_core', gemGeo, matGlow, false));
    gemGeo.dispose();

    // 4. Serrated Surgical Bone-Saw Blade (+Y tip, +Z chunky crosscut teeth, -Z spine)
    const bladeBaseY = guardY + 0.088 * S;
    const toothStartV = L.bladeLen * 0.08;
    const toothEndV = L.bladeLen * 0.90;
    const pitch = (toothEndV - toothStartV) / L.toothCount;

    const bladePts = [
        [-L.spineBackZ, 0],
        [L.bladeEdgeZ * 0.72, 0],
        [L.bladeEdgeZ, toothStartV]
    ];
    for (let i = 0; i < L.toothCount; i++) {
        const v0 = toothStartV + i * pitch;
        bladePts.push([L.bladeEdgeZ + L.toothDepth, v0 + pitch * 0.56]);
        bladePts.push([L.bladeEdgeZ, v0 + pitch]);
    }
    bladePts.push(
        [L.bladeEdgeZ * 0.72, L.bladeLen * 0.975],
        [L.bladeEdgeZ * 0.12, L.bladeLen],
        [-L.spineBackZ * 0.62, L.bladeLen * 0.985],
        [-L.spineBackZ, L.bladeLen * 0.91]
    );

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.0045 * S, {
        axis: 'x', cornerRadius: 0.0025 * S, bevelSegments: 2
    }), 0.15);
    const bladeMesh = markNamedPart(makeMesh('saw_serrated_blade', bladeGeo, matBlade));
    bladeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    // Reinforced Spine Clamp Rail along -Z back of blade
    const spineLen = L.bladeLen * 0.92;
    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spineThickX, spineLen, 0.036 * S, 0.008 * S, 2, 2.45));
    const spineMesh = markNamedPart(makeMesh('saw_spine_rail', spineGeo, matCore));
    spineMesh.position.set(0, bladeBaseY + spineLen * 0.5, -L.spineBackZ - 0.004 * S);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    // Top & bottom spine end-caps + clamping bolts (detailing front_34 and back_34)
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spineThickX * 1.12, 0.032 * S, 0.048 * S, 0.008 * S, 2, 2.4));
    const capTop = makeMesh('saw_spine_cap_top', capGeo, matFrame);
    capTop.position.set(0, bladeBaseY + spineLen - 0.010 * S, -L.spineBackZ - 0.002 * S);
    animGroup.add(capTop);

    const capBot = makeMesh('saw_spine_cap_bot', capGeo, matFrame);
    capBot.position.set(0, bladeBaseY + 0.022 * S, -L.spineBackZ - 0.002 * S);
    animGroup.add(capBot);
    capGeo.dispose();

    for (const sx of [-1, 1]) {
        for (const [idx, frac] of [0.22, 0.50, 0.78].entries()) {
            const bolt = makeMesh(`spine_bolt_${sx > 0 ? 'l' : 'r'}_${idx}`, rivetGeo, matAccent);
            bolt.position.set(sx * (L.spineThickX * 0.50), bladeBaseY + spineLen * frac, -L.spineBackZ - 0.004 * S);
            animGroup.add(bolt);
        }
    }
    rivetGeo.dispose();

    // 5. Calibration Depth Ruler & Surgical Serial Decals on +X and -X blade faces
    const rulerMat = makeCanvasDecal('mat_saw_ruler_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = 'rgba(34, 42, 52, 0.88)';
        ctx2d.fillRect(10, 12, w - 20, h - 24);
        ctx2d.strokeStyle = pal.accent;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(14, 16, w - 28, h - 32);
        ctx2d.fillStyle = '#EEF5FB';
        for (let i = 0; i <= 10; i++) {
            const y = 38 + i * ((h - 76) / 10);
            const tickW = i % 2 === 0 ? 46 : 26;
            ctx2d.fillRect(24, y, tickW, 4);
        }
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillStyle = glowHex;
        ctx2d.fillText('OSTEO-04', 28, h - 28, w - 56);
    }, { width: 256, height: 512, roughness: 0.30, metalness: 0.25 });
    mountSurfaceDecal('saw_depth_ruler_l', bladeMesh, rulerMat, [0.048 * S, L.bladeLen * 0.62], {
        face: '+x', offsetUV: [-0.012 * S, 0], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const badgeMat = makeCanvasDecal('mat_saw_badge_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = 'rgba(30, 36, 44, 0.90)';
        ctx2d.fillRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = pal.frame;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);
        // Stylized medical cross emblem
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.41, h * 0.20, w * 0.18, h * 0.44);
        ctx2d.fillRect(w * 0.28, h * 0.33, w * 0.44, h * 0.18);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('STERILE', w * 0.5, h * 0.80, w - 48);
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.22 });
    mountSurfaceDecal('saw_sterile_badge_r', clampMesh, badgeMat, [0.056 * S, 0.056 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 6. Optional Tension Bow Frame + Brass Wing-Nut Tensioner (Structure Toggle)
    if (hasTensionBow) {
        const bowTopY = bladeBaseY + L.bladeLen * 0.94;
        const bowGeo = makeTaperedTube([
            [0, guardY + 0.036 * S, -L.bolsterW * 0.44],
            [0, bladeBaseY + L.bladeLen * 0.12, -L.bowBackZ],
            [0, bladeBaseY + L.bladeLen * 0.54, -L.bowBackZ * 1.06],
            [0, bladeBaseY + L.bladeLen * 0.88, -L.bowBackZ * 0.82],
            [0, bowTopY, -L.spineBackZ * 0.35]
        ], [0.016 * S, 0.015 * S, 0.014 * S, 0.015 * S, 0.016 * S], 22, 8, {
            profile: 'd_trim', normalHint: [0, 0, -1]
        });
        const bowMesh = markNamedPart(makeMesh('saw_tension_bow', bowGeo, matFrame));
        animGroup.add(bowMesh);
        bowGeo.dispose();

        const tipYokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spineThickX * 1.08, 0.044 * S, 0.058 * S, 0.010 * S, 2, 2.4));
        const tipYoke = markNamedPart(makeMesh('saw_bow_tip_yoke', tipYokeGeo, matCore));
        tipYoke.position.set(0, bowTopY, -L.spineBackZ * 0.25);
        animGroup.add(tipYoke);
        tipYokeGeo.dispose();

        // Turned brass tensioning screw + wing-nut at rear bolster lug
        const screwGeo = makeLatheProfile([
            [0, 0], [L.rTension * 0.55, 0], [L.rTension * 0.55, 0.034 * S],
            [L.rTension * 0.92, 0.038 * S], [L.rTension * 0.92, 0.056 * S],
            [L.rTension * 0.58, 0.062 * S], [0, 0.064 * S]
        ], 12);
        screwGeo.rotateX(-Math.PI * 0.5);
        const tensionScrew = markNamedPart(makeMesh('saw_tension_screw', screwGeo, matAccent));
        tensionScrew.position.set(0, guardY + 0.036 * S, -L.bolsterW * 0.48);
        animGroup.add(tensionScrew);
        screwGeo.dispose();

        const wingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.018 * S, 0.022 * S, 0.006 * S, 2, 2.4));
        const wingNut = makeMesh('saw_tension_wingnut', wingGeo, matAccent);
        wingNut.position.set(0, guardY + 0.036 * S, -L.bolsterW * 0.48 - 0.052 * S);
        animGroup.add(wingNut);
        wingGeo.dispose();
    }

    // 7. Optional Skinned Sterile Wrist Strap & ID Tag (Structure Toggle)
    if (hasWristStrap || roleProfile.enableTasselOrPlume) {
        if (hasWristStrap) {
            const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0055 * S, 6, 12);
            const pommelRing = makeMesh('saw_pommel_ring', ringGeo, matAccent);
            pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
            animGroup.add(pommelRing);
            ringGeo.dispose();

            const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
            }));
            const strap = makeSkinnedTube('saw_wrist_strap', [
                [0, 0, 0], [0.008 * S, -0.065 * S, -0.012 * S], [0.012 * S, -0.140 * S, -0.018 * S]
            ], [0.014 * S, 0.019 * S, 0.011 * S], matStrap, {
                boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
            });
            for (const b of strap.bones) {
                registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
            }
        }
    }

    // Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + L.bladeLen, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_surgical_bone_saw', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}