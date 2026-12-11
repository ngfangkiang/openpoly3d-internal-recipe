// Asset: armored_knee_pads | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Matched articulated pair of armored knee pads with curved patella shells, upper/lower hinged lames, lateral fan wings, padded liners, and buckled rear straps.

export const meta = {
    id: 'armored_knee_pads',
    name: 'Armored Knee Pads',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_legs', 'articulated_lames'],
    sceneTags: ['armor', 'knee_pads', 'wearable', 'tactical', 'paladin'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_slate', options: ['tactical_slate', 'paladin_aegis', 'cyber_vanguard'] },
        accentColor: { type: 'color', group: 'style', default: '#00E5FF', options: ['#00E5FF', '#FF9E2C', '#C93B4B', '#D4A24C'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        hasSideWings: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Slate Guard', values: { colorway: 'tactical_slate', accentColor: '#00E5FF', fitClearance: 1.0, hasSideWings: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Low-Profile', values: { colorway: 'tactical_slate', accentColor: '#FF9E2C', fitClearance: 0.9, hasSideWings: false, openAmount: 0.2, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Paladin Poleyn Max', values: { colorway: 'paladin_aegis', accentColor: '#D4A24C', fitClearance: 1.15, hasSideWings: true, openAmount: 0.0, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Cyber Flex Night', values: { colorway: 'cyber_vanguard', accentColor: '#00E5FF', fitClearance: 1.05, hasSideWings: true, openAmount: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Greave Light', values: { colorway: 'paladin_aegis', accentColor: '#C93B4B', fitClearance: 1.0, hasSideWings: false, openAmount: 0.4, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['armored_pauldrons', 'tactical_bracers', 'paladin_helm', 'heavy_combat_boots'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeCurvedPatch, makeTaperedTube, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_slate', 'paladin_aegis', 'cyber_vanguard'], 'tactical_slate');
    const accentColor = resolveHex(options.accentColor, '#00E5FF');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const hasSideWings = options.hasSideWings !== undefined ? Boolean(options.hasSideWings) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, fitClearance, hasSideWings, openAmount, nightMode, scale: S });

    const PALETTES = {
        tactical_slate: { armor: '#46505C', trim: '#2E343D', hardware: '#B8C4D0', foam: '#383F48', leather: '#4B3626', rubber: '#262A30', liner: '#2A3038' },
        paladin_aegis: { armor: '#B8C4D0', trim: '#D4A24C', hardware: '#D4A24C', foam: '#5A3A22', leather: '#6E4726', rubber: '#3A414A', liner: '#4A2C2A' },
        cyber_vanguard: { armor: '#EEF5FB', trim: '#2F6FD6', hardware: '#B8C4D0', foam: '#2E333B', leather: '#3A414A', rubber: '#1F242B', liner: '#243040' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_slate;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const L = strictLayout({
        S,
        fitClearance,
        hasSideWings,
        rLeg: 0.068 * S * fitClearance,
        pairHalfX: Math.max(0.145 * S, (clr.torsoHalfW || 0.17) * 0.86 * S * (0.94 + 0.06 * fitClearance)),
        shellW: 0.152 * S * (0.92 + 0.08 * fitClearance),
        shellH: 0.142 * S,
        shellThick: 0.020 * S,
        foamW: 0.168 * S * (0.92 + 0.08 * fitClearance),
        foamH: 0.215 * S,
        foamThick: 0.022 * S,
        lameW: 0.136 * S * (0.92 + 0.08 * fitClearance),
        lameH: 0.068 * S,
        lameThick: 0.015 * S,
        hingeY: 0.062 * S,
        rRivet: 0.0085 * S,
        strapY: 0.064 * S,
        strapThick: 0.009 * S,
        flexRad: openAmount * 0.56
    });

    const matArmor = makeMat('mat_knee_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.86,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_knee_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.88
    });
    const matHardware = makeMat('mat_knee_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matFoam = makeMat('mat_knee_foam', 'cloth_accent', {
        color: pal.foam, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLiner = makeMat('mat_knee_liner', 'cloth_accent', {
        color: pal.liner, roughness: 0.90, metalness: 0.02, microKind: 'cloth'
    });
    const matLeather = makeMat('mat_knee_strap', 'secondary_trim', {
        color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather'
    });
    const matRubber = makeMat('mat_knee_bumper', 'secondary_trim', {
        color: pal.rubber, roughness: 0.62, metalness: 0.05, microKind: 'rubber'
    });
    const matAccent = makeMat('mat_knee_accent', 'emissive_core', {
        color: accentColor, roughness: 0.14, metalness: 0.12,
        emissive: accentColor, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: accentColor, dayEmissiveIntensity: 0.22,
        nightEmissive: accentColor, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matDecal = makeCanvasDecal('mat_knee_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(w * 0.20, h * 0.34);
        ctx.lineTo(w * 0.50, h * 0.62);
        ctx.lineTo(w * 0.80, h * 0.34);
        ctx.stroke();
        ctx.strokeStyle = accentColor;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(w * 0.28, h * 0.20);
        ctx.lineTo(w * 0.50, h * 0.42);
        ctx.lineTo(w * 0.72, h * 0.20);
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('KP-04', w * 0.50, h * 0.86, w * 0.76);
    }, {
        size: 256, roughness: 0.35, metalness: 0.10, transparent: true,
        dayEmissive: accentColor, dayEmissiveIntensity: 0.08,
        nightEmissive: accentColor, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: resHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_slate;
        const acc = resHex(applied.accentColor, '#00E5FF') || '#00E5FF';
        if (matByName.mat_knee_armor) matByName.mat_knee_armor.color.set(p.armor);
        if (matByName.mat_knee_trim) matByName.mat_knee_trim.color.set(p.trim);
        if (matByName.mat_knee_hardware) matByName.mat_knee_hardware.color.set(p.hardware);
        if (matByName.mat_knee_foam) matByName.mat_knee_foam.color.set(p.foam);
        if (matByName.mat_knee_liner) matByName.mat_knee_liner.color.set(p.liner);
        if (matByName.mat_knee_strap) matByName.mat_knee_strap.color.set(p.leather);
        if (matByName.mat_knee_bumper) matByName.mat_knee_bumper.color.set(p.rubber);
        if (matByName.mat_knee_accent) {
            matByName.mat_knee_accent.color.set(acc);
            setDayEmissive(matByName.mat_knee_accent, acc, 0.22);
            setNightEmissive(matByName.mat_knee_accent, acc, 1.45);
        }
        if (matByName.mat_knee_emblem) {
            setDayEmissive(matByName.mat_knee_emblem, acc, 0.08);
            setNightEmissive(matByName.mat_knee_emblem, acc, 0.45);
        }
    });

    const rivetGeo = makeLatheProfile([
        [0, 0],
        [L.rRivet * 1.12, 0],
        [L.rRivet * 1.12, L.rRivet * 0.45],
        [L.rRivet * 0.82, L.rRivet * 0.95],
        [0, L.rRivet * 1.05]
    ], 8);
    rivetGeo.rotateX(Math.PI * 0.5);

    const wingPts = [
        [0, -0.044 * S],
        [0.042 * S, -0.056 * S],
        [0.068 * S, -0.022 * S],
        [0.068 * S, 0.022 * S],
        [0.042 * S, 0.056 * S],
        [0, 0.044 * S]
    ];

    const bumperPts = [
        [-0.036 * S, -0.042 * S],
        [0.036 * S, -0.042 * S],
        [0.050 * S, -0.014 * S],
        [0.046 * S, 0.028 * S],
        [0.022 * S, 0.046 * S],
        [-0.022 * S, 0.046 * S],
        [-0.046 * S, 0.028 * S],
        [-0.050 * S, -0.014 * S]
    ];

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const padGroup = markNamedPart(makeGroup(`knee_pad_${side}`));
        padGroup.position.set(sgn * L.pairHalfX, 0, 0);
        animGroup.add(padGroup);

        const zFrontFoam = L.rLeg + 0.008 * S;
        const zFrontShell = zFrontFoam + L.foamThick * 0.62;

        // 1. Padded backing sleeve & breathable inner liner (4-view depth)
        const foamGeo = makeCurvedPatch(L.foamW, L.foamH, L.foamThick, 5.4 / S, 1.2 / S, { segX: 12, segY: 10, oval: 0.28 });
        const foamMesh = markNamedPart(makeMesh(`pad_cushion_${side}`, foamGeo, matFoam));
        foamMesh.position.set(0, 0, zFrontFoam);
        padGroup.add(foamMesh);

        const linerGeo = makeCurvedPatch(L.foamW * 0.84, L.foamH * 0.82, 0.010 * S, 5.6 / S, 1.1 / S, { segX: 10, segY: 8, oval: 0.25 });
        const linerMesh = makeMesh(`pad_inner_liner_${side}`, linerGeo, matLiner);
        linerMesh.position.set(0, 0, zFrontFoam - L.foamThick * 0.42);
        padGroup.add(linerMesh);

        // Upper and lower padded bolster rims
        for (const [bTag, bSgn] of [['top', 1], ['bot', -1]]) {
            const bolsterPts = [];
            for (let i = 0; i <= 8; i++) {
                const u = -1 + (2 * i) / 8;
                const ang = u * 1.12;
                bolsterPts.push([
                    Math.sin(ang) * (L.rLeg + 0.009 * S),
                    bSgn * L.foamH * 0.47,
                    Math.cos(ang) * (L.rLeg + 0.009 * S) - 0.006 * S
                ]);
            }
            const bolster = makeMesh(
                `pad_bolster_${bTag}_${side}`,
                makeTaperedTube(bolsterPts, [0.011 * S, 0.015 * S, 0.011 * S], 12, 8),
                matFoam
            );
            padGroup.add(bolster);
        }

        // 2. Primary Armored Patella Shell (Poleyn Cup)
        const shellGeo = makeCurvedPatch(L.shellW, L.shellH, L.shellThick, 4.6 / S, 3.0 / S, { segX: 14, segY: 12, oval: 0.48 });
        const shellMesh = markNamedPart(makeMesh(`patella_shell_${side}`, shellGeo, matArmor));
        shellMesh.position.set(0, 0, zFrontShell);
        padGroup.add(shellMesh);

        // Front Rubberized Strike Bumper + Decal
        const bumperGeo = makeBeveledExtrude(bumperPts, 0.018 * S, 0.006 * S, { axis: 'z', bevelSegments: 2 });
        const bumperMesh = markNamedPart(makeMesh(`patella_bumper_${side}`, bumperGeo, matRubber));
        bumperMesh.position.set(0, 0, zFrontShell + L.shellThick * 0.48);
        padGroup.add(bumperMesh);

        mountSurfaceDecal(`patella_decal_${side}`, bumperMesh, matDecal, [0.068 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: padGroup
        });

        // Sculpted Central Armor Crest Ridge & Emissive Status Strip
        const crestMesh = makeMesh(
            `patella_crest_${side}`,
            makeRoundedBox(0.026 * S, L.shellH * 0.78, 0.024 * S, 0.007 * S, 2, 2.4),
            matTrim
        );
        crestMesh.position.set(0, 0.006 * S, zFrontShell + L.shellThick * 0.25);
        padGroup.add(crestMesh);

        const accentBar = makeMesh(
            `patella_status_bar_${side}`,
            makeRoundedBox(0.011 * S, 0.036 * S, 0.012 * S, 0.0035 * S, 2, 2.2),
            matAccent,
            false
        );
        accentBar.position.set(0, 0.044 * S, zFrontShell + L.shellThick * 0.66);
        padGroup.add(accentBar);

        // 4 Chunky Perimeter Rivets
        for (const [rxSgn, rySgn] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) {
            const riv = makeMesh(`patella_rivet_${rxSgn > 0 ? 'p' : 'n'}_${rySgn > 0 ? 't' : 'b'}_${side}`, rivetGeo, matHardware);
            riv.position.set(rxSgn * L.shellW * 0.34, rySgn * L.shellH * 0.30, zFrontShell + 0.002 * S);
            riv.rotation.y = rxSgn * 0.42;
            riv.rotation.x = -rySgn * 0.22;
            padGroup.add(riv);
        }

        // 3. Articulated Upper Thigh Lame (Hinged Pivot)
        const upperPivot = markNamedPart(mountPivotAtLocal(`upper_lame_${side}_pivot`, padGroup, [0, L.hingeY, zFrontShell - 0.008 * S], {
            role: 'armor_lame_upper', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-38, 12] }, defaultOpenRatio: openAmount
        }));
        const upperOffset = makeOffsetGroup(upperPivot, `upper_lame_${side}_offset`, { rot: [-L.flexRad * 0.65, 0, 0] });

        const upperPlate = makeMesh(
            `upper_lame_plate_${side}`,
            makeCurvedPatch(L.lameW, L.lameH, L.lameThick, 4.8 / S, 1.4 / S, { segX: 12, segY: 6, oval: 0.22 }),
            matArmor
        );
        upperPlate.position.set(0, L.lameH * 0.42, 0.002 * S);
        upperOffset.add(upperPlate);

        const upperTrim = makeMesh(
            `upper_lame_trim_${side}`,
            makeRoundedBox(L.lameW * 0.62, 0.014 * S, 0.018 * S, 0.004 * S, 2, 2.3),
            matTrim
        );
        upperTrim.position.set(0, L.lameH * 0.72, 0.006 * S);
        upperOffset.add(upperTrim);

        for (const hSgn of [-1, 1]) {
            const knuckle = makeMesh(
                `upper_hinge_knuckle_${hSgn > 0 ? 'p' : 'n'}_${side}`,
                makeRoundedBox(0.018 * S, 0.024 * S, 0.022 * S, 0.006 * S, 2, 2.4),
                matHardware
            );
            knuckle.position.set(hSgn * L.lameW * 0.36, 0, -0.004 * S);
            upperOffset.add(knuckle);
        }

        // 4. Articulated Lower Shin Lame (Hinged Pivot)
        const lowerPivot = markNamedPart(mountPivotAtLocal(`lower_lame_${side}_pivot`, padGroup, [0, -L.hingeY, zFrontShell - 0.008 * S], {
            role: 'armor_lame_lower', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-12, 42] }, defaultOpenRatio: openAmount
        }));
        const lowerOffset = makeOffsetGroup(lowerPivot, `lower_lame_${side}_offset`, { rot: [L.flexRad * 0.75, 0, 0] });

        const lowerPlate = makeMesh(
            `lower_lame_plate_${side}`,
            makeCurvedPatch(L.lameW * 0.94, L.lameH * 1.08, L.lameThick, 4.9 / S, 1.5 / S, { segX: 12, segY: 6, oval: 0.30 }),
            matArmor
        );
        lowerPlate.position.set(0, -L.lameH * 0.44, 0.002 * S);
        lowerOffset.add(lowerPlate);

        const lowerTrim = makeMesh(
            `lower_lame_trim_${side}`,
            makeRoundedBox(L.lameW * 0.54, 0.014 * S, 0.018 * S, 0.004 * S, 2, 2.3),
            matTrim
        );
        lowerTrim.position.set(0, -L.lameH * 0.76, 0.005 * S);
        lowerOffset.add(lowerTrim);

        for (const hSgn of [-1, 1]) {
            const knuckle = makeMesh(
                `lower_hinge_knuckle_${hSgn > 0 ? 'p' : 'n'}_${side}`,
                makeRoundedBox(0.018 * S, 0.024 * S, 0.022 * S, 0.006 * S, 2, 2.4),
                matHardware
            );
            knuckle.position.set(hSgn * L.lameW * 0.34, 0, -0.004 * S);
            lowerOffset.add(knuckle);
        }

        // 5. Optional Lateral Poleyn Fan Wing Guard (Outer Side, Structure Knob)
        if (hasSideWings) {
            const wingGeo = makeBeveledExtrude(wingPts, 0.013 * S, 0.0045 * S, { axis: 'z', bevelSegments: 2 });
            const outerWing = markNamedPart(makeMesh(`side_wing_guard_${side}`, wingGeo, matArmor));
            outerWing.position.set(sgn * (L.rLeg + 0.014 * S), 0, 0.014 * S);
            outerWing.rotation.y = sgn * 1.18;
            if (sgn < 0) outerWing.rotation.z = Math.PI;
            padGroup.add(outerWing);

            const wingFlange = makeMesh(
                `side_wing_trim_${side}`,
                makeRoundedBox(0.014 * S, 0.072 * S, 0.018 * S, 0.004 * S, 2, 2.4),
                matTrim
            );
            wingFlange.position.set(sgn * (L.rLeg + 0.018 * S), 0, 0.036 * S);
            wingFlange.rotation.y = sgn * 0.45;
            padGroup.add(wingFlange);

            // Compact inner lateral bumper so knees stay clear during stride
            const innerBumper = makeMesh(
                `inner_lateral_guard_${side}`,
                makeRoundedBox(0.016 * S, 0.078 * S, 0.044 * S, 0.006 * S, 2, 2.5),
                matTrim
            );
            innerBumper.position.set(-sgn * (L.rLeg + 0.008 * S), 0, 0.024 * S);
            padGroup.add(innerBumper);
        }

        // 6. Dual Rear Retention Straps & Quick-Release Buckles (Back-3/4 Detail)
        for (const [sTag, sY] of [['upper', L.strapY], ['lower', -L.strapY]]) {
            const strapPts = [];
            const rStrap = L.rLeg + 0.007 * S;
            for (let i = 0; i <= 14; i++) {
                const frac = i / 14;
                const ang = (0.42 + frac * 1.16) * Math.PI;
                strapPts.push([
                    Math.sin(ang) * rStrap,
                    sY,
                    Math.cos(ang) * rStrap
                ]);
            }
            const strapMesh = makeMesh(
                `rear_strap_${sTag}_${side}`,
                makeTaperedTube(strapPts, L.strapThick, 16, 8, { profile: 'strap', aspect: 2.4, normalHint: [0, 1, 0] }),
                matLeather
            );
            padGroup.add(strapMesh);

            // Side strap anchor brackets embedded into foam cushion edges
            for (const anchorSgn of [-1, 1]) {
                const anchor = makeMesh(
                    `strap_anchor_${sTag}_${anchorSgn > 0 ? 'p' : 'n'}_${side}`,
                    makeRoundedBox(0.014 * S, 0.028 * S, 0.020 * S, 0.004 * S, 2, 2.3),
                    matHardware
                );
                anchor.position.set(anchorSgn * (L.rLeg + 0.006 * S), sY, 0.022 * S);
                padGroup.add(anchor);
            }

            // Rear Quick-Release Buckle Assembly at -Z
            const buckleBody = makeMesh(
                `rear_buckle_${sTag}_${side}`,
                makeRoundedBox(0.044 * S, 0.030 * S, 0.016 * S, 0.005 * S, 2, 2.4),
                matHardware
            );
            buckleBody.position.set(0, sY, -(rStrap + 0.004 * S));
            padGroup.add(buckleBody);

            const buckleLatch = makeMesh(
                `rear_buckle_latch_${sTag}_${side}`,
                makeRoundedBox(0.016 * S, 0.022 * S, 0.020 * S, 0.004 * S, 2, 2.2),
                matTrim
            );
            buckleLatch.position.set(0, sY, -(rStrap + 0.006 * S));
            padGroup.add(buckleLatch);
        }

        // 7. Hero Asymmetry: Left outer utility tag tab / Right outer wear-guard plate
        if (side === 'l') {
            const tagPlate = makeMesh(
                'asymmetric_id_tag_l',
                makeRoundedBox(0.012 * S, 0.036 * S, 0.028 * S, 0.004 * S, 2, 2.3),
                matHardware
            );
            tagPlate.position.set(L.rLeg + 0.012 * S, L.strapY, -0.012 * S);
            padGroup.add(tagPlate);
        } else {
            const wearTab = makeMesh(
                'asymmetric_strap_keeper_r',
                makeRoundedBox(0.014 * S, 0.034 * S, 0.024 * S, 0.004 * S, 2, 2.3),
                matRubber
            );
            wearTab.position.set(-(L.rLeg + 0.012 * S), -L.strapY, -0.016 * S);
            padGroup.add(wearTab);
        }

        addAutoCollider(padGroup, { name: `col_knee_pad_${side}`, type: 'box', parentNode: animGroup, pad: 0.008 * S, layer: 'equipment' });
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'prop_small' });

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