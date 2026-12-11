// Asset: sledgehammer | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
// 5-Layer Chunky Vinyl-Chibi Forged Sledgehammer with Modular Head Styles & Skinned Wrist Lanyard

export const meta = {
    id: 'sledgehammer',
    name: 'Heavy Forged Sledgehammer',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'hammer', 'sledgehammer', 'dwarf', 'blacksmith', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'forged_iron', options: ['forged_iron', 'industrial_hazard', 'runic_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        handleLength: { type: 'number', group: 'proportion', default: 0.96, min: 0.76, max: 1.18, step: 0.06 },
        headWidth: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.44, step: 0.03 },
        headStyle: { type: 'select', group: 'structure', default: 'octagonal_twin', options: ['octagonal_twin', 'demolition_wedge', 'forge_maul'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forged Iron Sledge', values: { finish: 'forged_iron', accentColor: '', handleLength: 0.96, headWidth: 0.34, headStyle: 'octagonal_twin', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Breacher', values: { finish: 'industrial_hazard', accentColor: '', handleLength: 0.76, headWidth: 0.26, headStyle: 'demolition_wedge', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Forge Maul', values: { finish: 'runic_bronze', accentColor: '', handleLength: 1.18, headWidth: 0.44, headStyle: 'forge_maul', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember Rune Maul', values: { finish: 'runic_bronze', accentColor: '#FF6B00', handleLength: 1.02, headWidth: 0.36, headStyle: 'forge_maul', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Demolition Wedge', values: { finish: 'industrial_hazard', accentColor: '#FF9E2C', handleLength: 0.90, headWidth: 0.40, headStyle: 'demolition_wedge', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['heavy_anvil_workbench', 'dwarf_blacksmith_hero', 'mining_pickaxe', 'iron_bound_toolbox'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeRecessedPanel,
        makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['forged_iron', 'industrial_hazard', 'runic_bronze'], 'forged_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const handleLength = clamp(options.handleLength, 0.76, 1.18, 0.96);
    const headWidth = clamp(options.headWidth, 0.26, 0.44, 0.34);
    const headStyle = pick(options.headStyle, ['octagonal_twin', 'demolition_wedge', 'forge_maul'], 'octagonal_twin');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, handleLength, headWidth, headStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: finish === 'runic_bronze' ? 'legendary' : (finish === 'industrial_hazard' ? 'epic' : 'rare')
    });

    const PALETTES = {
        forged_iron: {
            head: '#434B56', strike: '#B8C4D0', trim: '#D4A24C',
            wood: '#9C6B3F', grip: '#4E3422', lanyard: '#C93B4B',
            collar: '#2E343D', glow: '#FF9E2C', decalBg: '#323842'
        },
        industrial_hazard: {
            head: '#3A414A', strike: '#C2CDD8', trim: '#F2B705',
            wood: '#8A5E36', grip: '#2C3038', lanyard: '#E05A2B',
            collar: '#23272E', glow: '#FFB800', decalBg: '#262A30'
        },
        runic_bronze: {
            head: '#4A413B', strike: '#D2C2A8', trim: '#D89B42',
            wood: '#6E4726', grip: '#5A3A22', lanyard: '#8C2D3B',
            collar: '#332C28', glow: '#FF6B00', decalBg: '#3B2F28'
        }
    };
    const pal = PALETTES[finish] || PALETTES.forged_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const headCenterYRaw = (handleLength - 0.14) * S;
    const headHalfZRaw = headWidth * 0.5 * S;
    const headHRaw = (headStyle === 'forge_maul' ? 0.158 : 0.142) * S;
    const headThickXRaw = (headStyle === 'forge_maul' ? 0.148 : 0.132) * S;

    const L = strictLayout({
        S,
        gripLen: 0.28 * S,
        rGrip: 0.025 * S,
        rShaft: 0.023 * S,
        offhandY: Math.min(0.28 * S, headCenterYRaw * 0.36),
        headCenterY: headCenterYRaw,
        headHalfZ: headHalfZRaw,
        headH: headHRaw,
        headThickX: headThickXRaw,
        headTopY: headCenterYRaw + headHRaw * 0.5,
        headBotY: headCenterYRaw - headHRaw * 0.5,
        neckCollarY: headCenterYRaw - headHRaw * 0.5 - 0.055 * S,
        rRivet: 0.011 * S
    });

    const matHead = makeMat('mat_sledge_head', 'metal_hardware', {
        color: pal.head, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matStrike = makeMat('mat_sledge_strike', 'metal_hardware', {
        color: pal.strike, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.94
    });
    const matTrim = makeMat('mat_sledge_trim', 'metal_hardware', {
        color: pal.trim, roughness: finish === 'industrial_hazard' ? 0.38 : 0.26,
        metalness: finish === 'industrial_hazard' ? 0.32 : 0.54,
        hdrMetalness: finish === 'industrial_hazard' ? 0.52 : 0.88
    });
    const matCollar = makeMat('mat_sledge_collar', 'secondary_trim', {
        color: pal.collar, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.78, microKind: 'knurled_grip'
    });
    const matWood = makeMat('mat_sledge_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matGrip = makeMat('mat_sledge_grip', 'primary_surface', {
        color: pal.grip, roughness: 0.78, metalness: 0.04, microKind: 'leather'
    });
    const matLanyard = makeMat('mat_sledge_lanyard', 'cloth_accent', {
        color: pal.lanyard, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matEmber = makeMat('mat_sledge_ember', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.forged_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sledge_head) matByName.mat_sledge_head.color.set(p.head);
        if (matByName.mat_sledge_strike) matByName.mat_sledge_strike.color.set(p.strike);
        if (matByName.mat_sledge_trim) matByName.mat_sledge_trim.color.set(p.trim);
        if (matByName.mat_sledge_collar) matByName.mat_sledge_collar.color.set(p.collar);
        if (matByName.mat_sledge_wood) matByName.mat_sledge_wood.color.set(p.wood);
        if (matByName.mat_sledge_grip) matByName.mat_sledge_grip.color.set(p.grip);
        if (matByName.mat_sledge_lanyard) matByName.mat_sledge_lanyard.color.set(p.lanyard);
        if (matByName.mat_sledge_ember) {
            matByName.mat_sledge_ember.color.set(g);
            setDayEmissive(matByName.mat_sledge_ember, g, 0.32);
            setNightEmissive(matByName.mat_sledge_ember, g, 1.50);
        }
    });

    // 1. Primary Ergonomic Grip & Pommel Counterweight (anchored at grip-center [0, 0, 0])
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matEmber }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'sledge_primary_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelBellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.052 * S],
        [0.024 * S, -0.048 * S],
        [0.036 * S, -0.026 * S],
        [0.032 * S, 0.006 * S],
        [0.026 * S, 0.020 * S],
        [0, 0.020 * S]
    ], 14, [0.92, 1.0, 1.12]), 0.14);
    const pommelBell = markNamedPart(makeMesh('sledge_pommel_bell', pommelBellGeo, matCollar));
    pommelBell.position.set(0, gripRes.pommelBottomY - 0.008 * S, 0);
    animGroup.add(pommelBell);
    pommelBellGeo.dispose();

    const lugGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 6, 12);
    const pommelLug = makeMesh('sledge_pommel_lug', lugGeo, matTrim);
    pommelLug.position.set(0, gripRes.pommelBottomY - 0.056 * S, 0);
    animGroup.add(pommelLug);
    lugGeo.dispose();

    const lanyardPivot = markNamedPart(makeBonePivot('lanyard_pivot', animGroup, [0, gripRes.pommelBottomY - 0.062 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-42, 42], z: [-42, 42] }
    }));
    const lanyardRig = makeSkinnedTube('sledge_wrist_lanyard', [
        [0, 0, 0],
        [0.006 * S, -0.055 * S, -0.010 * S],
        [0.012 * S, -0.118 * S, -0.015 * S]
    ], [0.012 * S, 0.016 * S, 0.007 * S], matLanyard, {
        boneCount: 3, bonePrefix: 'lanyard', parent: lanyardPivot, profile: 'strap', aspect: 0.30
    });
    for (const b of lanyardRig.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 2. Contoured Oval Hickory Shaft + Choke-Up Offhand Grip + Overstrike Collar
    const shaftY0 = gripRes.topY - 0.025 * S;
    const shaftY1 = L.headTopY + 0.016 * S;
    const shaftLen = shaftY1 - shaftY0;
    const shaftGeo = makeLatheProfile([
        [0, 0],
        [L.rShaft * 0.96, 0],
        [L.rShaft * 0.90, shaftLen * 0.16],
        [L.rShaft * 1.02, shaftLen * 0.40],
        [L.rShaft * 0.96, shaftLen * 0.68],
        [L.rShaft * 1.24, shaftLen * 0.86],
        [L.rShaft * 1.30, shaftLen * 0.98],
        [L.rShaft * 1.18, shaftLen],
        [0, shaftLen]
    ], 16, [0.84, 1.0, 1.20]);
    const shaftMesh = markNamedPart(makeMesh('sledge_hickory_shaft', shaftGeo, matWood));
    shaftMesh.position.set(0, shaftY0, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const chokeY0 = L.offhandY - 0.068 * S;
    const chokeY1 = L.offhandY + 0.068 * S;
    const chokeGeo = wrapRibbonOnSurface(L.rShaft * 1.08, chokeY0, chokeY1, {
        turns: 4.5, samples: 44, thickness: 0.007 * S, width: 0.024 * S, embed: 0.003 * S, profile: 'strap'
    });
    const chokeWrap = markNamedPart(makeMesh('sledge_offhand_wrap', chokeGeo, matGrip));
    chokeWrap.scale.set(0.88, 1.0, 1.18);
    animGroup.add(chokeWrap);
    chokeGeo.dispose();

    const cinchGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S],
        [L.rShaft * 1.18, -0.012 * S],
        [L.rShaft * 1.26, 0],
        [L.rShaft * 1.18, 0.012 * S],
        [0, 0.012 * S]
    ], 14, [0.88, 1.0, 1.20]), 0.12);
    for (const [idx, cy] of [chokeY0 - 0.006 * S, chokeY1 + 0.006 * S].entries()) {
        const ring = makeMesh(`sledge_cinch_ring_${idx}`, cinchGeo, matTrim);
        ring.position.set(0, cy, 0);
        animGroup.add(ring);
    }
    cinchGeo.dispose();

    const overstrikeH = 0.115 * S;
    const overstrikeGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.rShaft * 2.55, overstrikeH, L.rShaft * 3.15, 0.014 * S, 2, 2.4, 1.16
    ), 0.14);
    const overstrikeCollar = markNamedPart(makeMesh('sledge_overstrike_collar', overstrikeGeo, matCollar));
    overstrikeCollar.position.set(0, L.neckCollarY, 0);
    animGroup.add(overstrikeCollar);
    overstrikeGeo.dispose();

    const langetH = 0.18 * S;
    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        0.014 * S, langetH, 0.036 * S, 0.006 * S, 2, 2.4
    ), 0.14);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const langet = makeMesh(`sledge_langet_${tag}`, langetGeo, matTrim);
        langet.position.set(sx * (L.rShaft * 1.16), L.headBotY - langetH * 0.42, 0);
        animGroup.add(langet);

        for (const [rIdx, ry] of [L.neckCollarY - 0.034 * S, L.neckCollarY + 0.022 * S].entries()) {
            const riv = makeMesh(`sledge_collar_rivet_${tag}_${rIdx}`, rivetGeo, matStrike);
            riv.position.set(sx * (L.rShaft * 1.28), ry, 0);
            animGroup.add(riv);
        }
    }
    langetGeo.dispose();

    // 3. Heavy Sculpted Forged Hammer Head (Primary Massing + Modular Head Style)
    const hz = L.headHalfZ;
    const hh = L.headH * 0.5;
    const waistH = hh * 0.80;
    const headCorePts = headStyle === 'demolition_wedge'
        ? [
            [-hz * 0.86, -hh * 0.68],
            [-hz * 0.34, -waistH],
            [0, -hh * 1.04],
            [hz * 0.36, -waistH],
            [hz * 0.88, -hh * 0.94],
            [hz * 0.88, hh * 0.94],
            [hz * 0.36, waistH],
            [0, hh * 1.04],
            [-hz * 0.34, waistH],
            [-hz * 0.86, hh * 0.68]
        ]
        : [
            [-hz * 0.86, -hh * 0.94],
            [-hz * 0.36, -waistH],
            [0, -hh * 1.05],
            [hz * 0.36, -waistH],
            [hz * 0.86, -hh * 0.94],
            [hz * 0.86, hh * 0.94],
            [hz * 0.36, waistH],
            [0, hh * 1.05],
            [-hz * 0.36, waistH],
            [-hz * 0.86, hh * 0.94]
        ];
    const headCoreGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(headCorePts, L.headThickX, 0.016 * S, {
        axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
    }), 0.16);
    const headCore = markNamedPart(makeMesh('sledge_head_core', headCoreGeo, matHead));
    headCore.position.set(0, L.headCenterY, 0);
    animGroup.add(headCore);
    headCoreGeo.dispose();

    // Octagonal impact face builder helper (inline inside buildAsset)
    const octR = Math.min(L.headThickX, L.headH) * 0.51;
    const octC = octR * 0.44;
    const octPts = [
        [-octC, -octR], [octC, -octR], [octR, -octC], [octR, octC],
        [octC, octR], [-octC, octR], [-octR, octC], [-octR, -octC]
    ];
    const strikeFaceDepth = 0.036 * S;
    const strikeFaceGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, strikeFaceDepth, 0.011 * S, {
        axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.18);

    const frontFace = markNamedPart(makeMesh('sledge_strike_face_front', strikeFaceGeo, matStrike));
    frontFace.position.set(0, L.headCenterY, hz * 0.86 + strikeFaceDepth * 0.35);
    animGroup.add(frontFace);

    if (headStyle === 'demolition_wedge') {
        const wedgeLen = hz * 0.34;
        const wedgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-wedgeLen, -hh * 0.18],
            [0.018 * S, -hh * 0.72],
            [0.018 * S, hh * 0.72],
            [-wedgeLen, hh * 0.18]
        ], L.headThickX * 0.82, 0.012 * S, {
            axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
        }), 0.18);
        const rearWedge = markNamedPart(makeMesh('sledge_rear_wedge', wedgeGeo, matStrike));
        rearWedge.position.set(0, L.headCenterY, -hz * 0.84);
        animGroup.add(rearWedge);
        wedgeGeo.dispose();

        const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.headThickX * 0.58, 0.024 * S, hz * 0.46, 0.008 * S, 2, 2.4
        ), 0.14);
        for (const sy of [-1, 1]) {
            const gusset = makeMesh(`sledge_wedge_gusset_${sy > 0 ? 't' : 'b'}`, gussetGeo, matTrim);
            gusset.position.set(0, L.headCenterY + sy * (hh * 0.76), -hz * 0.62);
            animGroup.add(gusset);
        }
        gussetGeo.dispose();
    } else {
        const rearFace = markNamedPart(makeMesh('sledge_strike_face_rear', strikeFaceGeo, matStrike));
        rearFace.position.set(0, L.headCenterY, -(hz * 0.86 + strikeFaceDepth * 0.35));
        animGroup.add(rearFace);
    }
    strikeFaceGeo.dispose();

    // Extra Heavy Bumper Bands & Corner Studs for 'forge_maul'
    if (headStyle === 'forge_maul') {
        const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.headThickX + 0.018 * S, L.headH * 0.88, 0.032 * S, 0.010 * S, 2, 2.4
        ), 0.15);
        for (const sz of [-1, 1]) {
            const band = makeMesh(`sledge_maul_band_${sz > 0 ? 'f' : 'b'}`, bandGeo, matTrim);
            band.position.set(0, L.headCenterY, sz * (hz * 0.46));
            animGroup.add(band);
        }
        bandGeo.dispose();
    }

    // 4. Recessed Side Cheek Plates + Forged Emblem / Hazard Decals
    const cheekW = 0.022 * S;
    const cheekH = L.headH * 0.66;
    const cheekD = hz * 0.86;
    const cheekGeoL = bakeConvexEdgeHighlight(makeRecessedPanel(cheekW, cheekH, cheekD, 0.012 * S, 0.008 * S, 0.005 * S, {
        upAxis: '+x'
    }), 0.14);
    const cheekGeoR = bakeConvexEdgeHighlight(makeRecessedPanel(cheekW, cheekH, cheekD, 0.012 * S, 0.008 * S, 0.005 * S, {
        upAxis: '-x'
    }), 0.14);
    const cheekL = markNamedPart(makeMesh('sledge_cheek_plate_l', cheekGeoL, matCollar));
    cheekL.position.set(L.headThickX * 0.5 + cheekW * 0.25, L.headCenterY, 0);
    animGroup.add(cheekL);
    const cheekR = markNamedPart(makeMesh('sledge_cheek_plate_r', cheekGeoR, matCollar));
    cheekR.position.set(-(L.headThickX * 0.5 + cheekW * 0.25), L.headCenterY, 0);
    animGroup.add(cheekR);
    cheekGeoL.dispose();
    cheekGeoR.dispose();

    const emblemMat = makeCanvasDecal('mat_sledge_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.decalBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        if (finish === 'industrial_hazard') {
            ctx2d.fillStyle = pal.trim;
            for (let i = -h; i < w + h; i += 44) {
                ctx2d.beginPath();
                ctx2d.moveTo(i, 16);
                ctx2d.lineTo(i + 20, 16);
                ctx2d.lineTo(i - 24, h - 16);
                ctx2d.lineTo(i - 44, h - 16);
                ctx2d.closePath();
                ctx2d.fill();
            }
            ctx2d.fillStyle = '#1E2228';
            ctx2d.fillRect(w * 0.18, h * 0.28, w * 0.64, h * 0.44);
            ctx2d.fillStyle = pal.trim;
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('12 LB', w * 0.5, h * 0.52, w * 0.56);
        } else {
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.18);
            ctx2d.lineTo(w * 0.78, h * 0.5);
            ctx2d.lineTo(w * 0.5, h * 0.82);
            ctx2d.lineTo(w * 0.22, h * 0.5);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.strokeStyle = pal.strike;
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.22, h * 0.5);
            ctx2d.lineTo(w * 0.78, h * 0.5);
            ctx2d.stroke();
        }
    }, { width: 256, height: 192, roughness: 0.34, metalness: 0.24 });

    mountSurfaceDecal('sledge_cheek_emblem_l', cheekL, emblemMat, [cheekD * 0.68, cheekH * 0.62], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('sledge_cheek_emblem_r', cheekR, emblemMat, [cheekD * 0.68, cheekH * 0.62], {
        face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Head Corner Domed Rivets
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const headRiv = makeMesh(`sledge_head_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
            headRiv.position.set(sx * (L.headThickX * 0.49), L.headCenterY + hh * 0.44, sz * (hz * 0.66));
            animGroup.add(headRiv);
        }
    }
    rivetGeo.dispose();

    // 5. Top-Down Crown Eye Boss, Steel Cross-Wedge & Focal Energy Core
    const crownBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.headThickX * 0.64, 0.024 * S, L.headThickX * 0.76, 0.008 * S, 2, 2.4
    ), 0.14);
    const crownBoss = markNamedPart(makeMesh('sledge_crown_eye_boss', crownBossGeo, matTrim));
    crownBoss.position.set(0, L.headTopY + 0.008 * S, 0);
    animGroup.add(crownBoss);
    crownBossGeo.dispose();

    const wedgePinGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.rShaft * 1.45, 0.016 * S, 0.012 * S, 0.004 * S, 2, 2.4
    ), 0.14);
    const crownWedge = makeMesh('sledge_crown_wedge_pin', wedgePinGeo, matStrike);
    crownWedge.position.set(0, L.headTopY + 0.020 * S, 0);
    animGroup.add(crownWedge);
    wedgePinGeo.dispose();

    // Asymmetric Forged Inspection Tag on +X Lower Cheek Shoulder
    const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.032 * S, 0.056 * S, 0.004 * S, 2, 2.4), 0.14);
    const sideTag = markNamedPart(makeMesh('sledge_asymmetric_stamp', tagGeo, matTrim));
    sideTag.position.set(L.headThickX * 0.49, L.headCenterY - hh * 0.48, hz * 0.60);
    animGroup.add(sideTag);
    tagGeo.dispose();

    // Standard Energy Core Node (localized <= 10% ember core on crown)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.headTopY + 0.038 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)), 0.12);
    const emberCore = makeMesh('sledge_ember_core', emberGeo, matEmber, false);
    corePivot.add(emberCore);
    emberGeo.dispose();

    // 6. Standard Sockets & Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.headTopY + 0.055 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider([shaftMesh, gripRes.group], {
        name: 'col_sledge_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment'
    });
    addAutoCollider([headCore, frontFace], {
        name: 'col_sledge_head', type: 'box', parentNode: animGroup, layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}