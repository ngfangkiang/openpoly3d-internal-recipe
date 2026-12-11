// Asset: extended_drum_magazine | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Tactical extended drum magazine pickup (single & twin beta-C layouts, clear ammo window, winding rotor, LED counter).

export const meta = {
    id: 'extended_drum_magazine',
    name: 'Extended Drum Magazine',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'weapon_attachment', 'ammo_container'],
    sceneTags: ['magazine', 'drum_mag', 'ammo', 'tactical', 'attachment', 'loot', 'pickup', 'scifi_trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_slate', options: ['tactical_slate', 'desert_tan', 'crimson_specops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        drumRadius: { type: 'number', group: 'proportion', default: 0.145, min: 0.12, max: 0.175, step: 0.01 },
        drumLayout: { type: 'select', group: 'structure', default: 'single_drum', options: ['single_drum', 'twin_beta_drum'] },
        hasClearWindow: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Tactical 60-Round Drum',
            values: { colorway: 'tactical_slate', accentColor: '', drumRadius: 0.145, drumLayout: 'single_drum', hasClearWindow: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 40-Round Drum',
            values: { colorway: 'desert_tan', accentColor: '', drumRadius: 0.12, drumLayout: 'single_drum', hasClearWindow: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: '100-Round Twin Beta Drum',
            values: { colorway: 'tactical_slate', accentColor: '', drumRadius: 0.165, drumLayout: 'twin_beta_drum', hasClearWindow: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Ops Tracer Drum',
            values: { colorway: 'crimson_specops', accentColor: '#00E5FF', drumRadius: 0.15, drumLayout: 'single_drum', hasClearWindow: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Armored Twin Spec-Ops',
            values: { colorway: 'desert_tan', accentColor: '#FF9E2C', drumRadius: 0.14, drumLayout: 'twin_beta_drum', hasClearWindow: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tactical_ammo_crate', 'reflex_holographic_sight', 'suppressor_barrel_mod', 'modular_rifle_case'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_slate', 'desert_tan', 'crimson_specops'], 'tactical_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const drumRadius = clamp(options.drumRadius, 0.12, 0.175, 0.145);
    const drumLayout = pick(options.drumLayout, ['single_drum', 'twin_beta_drum'], 'single_drum');
    const hasClearWindow = options.hasClearWindow !== undefined ? Boolean(options.hasClearWindow) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, drumRadius, drumLayout, hasClearWindow, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        tactical_slate: { body: '#3C434E', rubber: '#262B33', metal: '#8F9AA8', follower: '#E85D3F', led: '#00E5FF', decalBg: '#2A3038' },
        desert_tan: { body: '#A89373', rubber: '#4E4438', metal: '#78726A', follower: '#D95338', led: '#FF9E2C', decalBg: '#5C5040' },
        crimson_specops: { body: '#353942', rubber: '#22252C', metal: '#9EA8B5', follower: '#C93B4B', led: '#FF3B6B', decalBg: '#2B242B' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_slate;
    const ledHex = resolveHex(accentColor, pal.led);
    const isTwin = drumLayout === 'twin_beta_drum';

    const L = strictLayout({
        S,
        isTwin,
        hasClearWindow,
        rDrum: drumRadius * S,
        rLobe: (isTwin ? drumRadius * 0.82 : drumRadius) * S,
        lobeSpanX: (isTwin ? drumRadius * 0.88 : 0) * S,
        drumDepth: 0.118 * S,
        bumperH: 0.022 * S,
        drumCenterY: (isTwin ? drumRadius * 0.82 : drumRadius) * S + 0.014 * S,
        towerW: 0.072 * S,
        towerD: 0.094 * S,
        towerH: 0.165 * S,
        rHub: 0.036 * S,
        rBolt: 0.0065 * S,
        rCase: 0.0095 * S,
        caseLen: 0.044 * S
    });

    const matPolymer = makeMat('mat_drum_polymer', 'primary_surface', {
        color: pal.body, roughness: 0.56, metalness: 0.04,
        microKind: 'panel_lines', aoAxis: 'radial_y', weathering: roleProfile.weatheringPreset
    });
    const matTowerPoly = makeMat('mat_tower_polymer', 'primary_surface', {
        color: pal.body, roughness: 0.54, metalness: 0.04,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matRubber = makeMat('mat_rubber_bumper', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGrip = makeMat('mat_grip_knurl', 'secondary_trim', {
        color: pal.rubber, roughness: 0.78, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matSteel = makeMat('mat_steel_hardware', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkIron = makeMat('mat_dark_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_brass_casing', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCopper = makeMat('mat_copper_tip', 'metal_hardware', {
        color: '#C87642', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matFollower = makeMat('mat_follower_accent', 'cloth_accent', {
        color: pal.follower, roughness: 0.42, metalness: 0.04
    });
    const matWindow = makeMat('mat_window_glass', 'glass_clear', {
        color: '#CFE8F5', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });
    const matLed = makeMat('mat_led_core', 'emissive_core', {
        color: ledHex, roughness: 0.16, metalness: 0.08,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.38,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const capacityLabel = isTwin ? '100 RD' : '60 RD';
    const matRearSpecDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5;
        ctx.fillStyle = pal.decalBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(255,255,255,0.28)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(capacityLabel, cx, cy - 36, w * 0.66);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('5.56x45 NATO', cx, cy + 16, w * 0.66);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('WIND CLOCKWISE', cx, cy + 62, w * 0.64);
    }, { size: 512, roughness: 0.48, metalness: 0.05, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_slate;
        const g = rHex(applied.accentColor, p.led);
        if (matByName.mat_drum_polymer) matByName.mat_drum_polymer.color.set(p.body);
        if (matByName.mat_tower_polymer) matByName.mat_tower_polymer.color.set(p.body);
        if (matByName.mat_rubber_bumper) matByName.mat_rubber_bumper.color.set(p.rubber);
        if (matByName.mat_grip_knurl) matByName.mat_grip_knurl.color.set(p.rubber);
        if (matByName.mat_steel_hardware) matByName.mat_steel_hardware.color.set(p.metal);
        if (matByName.mat_follower_accent) matByName.mat_follower_accent.color.set(p.follower);
        if (matByName.mat_led_core) {
            matByName.mat_led_core.color.set(g);
            setDayEmissive(matByName.mat_led_core, g, 0.38);
            setNightEmissive(matByName.mat_led_core, g, 1.55);
        }
    });

    const halfD = L.drumDepth * 0.5;
    const drumOffsets = L.isTwin ? [-L.lobeSpanX, L.lobeSpanX] : [0];

    const drumCaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -halfD],
        [L.rLobe * 0.86, -halfD],
        [L.rLobe * 0.96, -halfD + 0.010 * S],
        [L.rLobe, -halfD + 0.022 * S],
        [L.rLobe, halfD - 0.022 * S],
        [L.rLobe * 0.96, halfD - 0.010 * S],
        [L.rLobe * 0.86, halfD],
        [0, halfD]
    ], 24));

    const frontBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rLobe * 0.72, 0],
        [L.rLobe * 0.91, 0],
        [L.rLobe * 0.91, 0.010 * S],
        [L.rLobe * 0.84, 0.014 * S],
        [L.rLobe * 0.74, 0.014 * S],
        [L.rLobe * 0.72, 0.008 * S]
    ], 24));

    const rearPlateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rLobe * 0.78, 0],
        [L.rLobe * 0.82, 0.006 * S],
        [L.rLobe * 0.74, 0.011 * S],
        [0, 0.011 * S]
    ], 22));

    const cartCaseGeo = makeLatheProfile([
        [0, -L.caseLen * 0.5],
        [L.rCase * 1.08, -L.caseLen * 0.5],
        [L.rCase * 1.08, -L.caseLen * 0.42],
        [L.rCase, -L.caseLen * 0.36],
        [L.rCase * 0.94, L.caseLen * 0.18],
        [L.rCase * 0.62, L.caseLen * 0.34],
        [L.rCase * 0.62, L.caseLen * 0.5],
        [0, L.caseLen * 0.5]
    ], 10);

    const cartTipGeo = makeLatheProfile([
        [0, L.caseLen * 0.46],
        [L.rCase * 0.60, L.caseLen * 0.46],
        [L.rCase * 0.46, L.caseLen * 0.72],
        [L.rCase * 0.14, L.caseLen * 0.92],
        [0, L.caseLen * 0.96]
    ], 10);

    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.012 * S, 6);
    const ribGeo = makeRoundedBox(0.014 * S, L.rLobe * 0.54, 0.010 * S, 0.003 * S, 1, 2.3);
    const rimBandGeo = makeRoundedBox(0.022 * S, 0.012 * S, L.drumDepth * 0.74, 0.004 * S, 1, 2.2);

    drumOffsets.forEach((dx, di) => {
        const tag = L.isTwin ? (di === 0 ? 'l' : 'r') : 'main';
        const drumMesh = markNamedPart(makeMesh(`drum_housing_${tag}`, drumCaseGeo, matPolymer));
        drumMesh.rotation.x = Math.PI * 0.5;
        drumMesh.position.set(dx, L.drumCenterY, 0);
        animGroup.add(drumMesh);

        const bezel = makeMesh(`drum_front_bezel_${tag}`, frontBezelGeo, matSteel);
        bezel.rotation.x = Math.PI * 0.5;
        bezel.position.set(dx, L.drumCenterY, halfD - 0.002 * S);
        animGroup.add(bezel);

        const rearPlate = markNamedPart(makeMesh(`drum_rear_plate_${tag}`, rearPlateGeo, matDarkIron));
        rearPlate.rotation.x = -Math.PI * 0.5;
        rearPlate.position.set(dx, L.drumCenterY, -halfD + 0.002 * S);
        animGroup.add(rearPlate);

        const specDia = L.rLobe * 1.12;
        mountSurfaceDecal(`drum_rear_spec_${tag}`, rearPlate, matRearSpecDecal, [specDia, specDia], {
            face: '-z',
            shape: 'circle',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            parent: animGroup
        });

        for (let b = 0; b < 6; b++) {
            const ang = (b / 6) * Math.PI * 2 + Math.PI / 6;
            const bx = dx + Math.cos(ang) * L.rLobe * 0.84;
            const by = L.drumCenterY + Math.sin(ang) * L.rLobe * 0.84;
            const fBolt = makeMesh(`drum_bolt_f_${tag}_${b + 1}`, boltGeo, matDarkIron);
            fBolt.rotation.x = Math.PI * 0.5;
            fBolt.position.set(bx, by, halfD + 0.010 * S);
            animGroup.add(fBolt);

            const rBolt = makeMesh(`drum_bolt_r_${tag}_${b + 1}`, boltGeo, matSteel);
            rBolt.rotation.x = Math.PI * 0.5;
            rBolt.position.set(bx, by, -halfD - 0.008 * S);
            animGroup.add(rBolt);
        }

        for (let t = 0; t < 5; t++) {
            const ang = -Math.PI * 0.85 + (t / 4) * Math.PI * 0.70;
            if (L.isTwin && ((di === 0 && Math.cos(ang) > 0.35) || (di === 1 && Math.cos(ang) < -0.35))) continue;
            const lug = makeMesh(`drum_rim_lug_${tag}_${t + 1}`, rimBandGeo, matRubber);
            lug.position.set(dx + Math.cos(ang) * (L.rLobe + 0.002 * S), L.drumCenterY + Math.sin(ang) * (L.rLobe + 0.002 * S), 0);
            lug.rotation.z = ang - Math.PI * 0.5;
            animGroup.add(lug);
        }

        if (L.hasClearWindow) {
            const cavityGeo = makeLatheProfile([
                [0, 0], [L.rLobe * 0.72, 0], [L.rLobe * 0.72, 0.005 * S], [0, 0.005 * S]
            ], 20);
            const cavity = makeMesh(`drum_window_backing_${tag}`, cavityGeo, matRubber);
            cavity.rotation.x = Math.PI * 0.5;
            cavity.position.set(dx, L.drumCenterY, halfD - 0.004 * S);
            animGroup.add(cavity);
            cavityGeo.dispose();

            const rCartRing = L.rLobe * 0.54;
            const roundCount = 8;
            for (let c = 0; c < roundCount; c++) {
                const ang = (c / roundCount) * Math.PI * 2 + 0.25;
                const rx = dx + Math.cos(ang) * rCartRing;
                const ry = L.drumCenterY + Math.sin(ang) * rCartRing;
                if (c === roundCount - 1) {
                    const foll = makeMesh(`drum_follower_${tag}`, makeRoundedBox(0.022 * S, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.3), matFollower);
                    foll.position.set(rx, ry, halfD + 0.003 * S);
                    foll.rotation.z = ang;
                    animGroup.add(foll);
                } else {
                    const rndHead = makeMesh(`drum_round_brass_${tag}_${c + 1}`, new THREE.CylinderGeometry(L.rCase * 1.15, L.rCase * 1.15, 0.010 * S, 10), matBrass);
                    rndHead.rotation.x = Math.PI * 0.5;
                    rndHead.position.set(rx, ry, halfD + 0.003 * S);
                    animGroup.add(rndHead);

                    const primer = makeMesh(`drum_round_primer_${tag}_${c + 1}`, new THREE.CylinderGeometry(L.rCase * 0.42, L.rCase * 0.42, 0.004 * S, 8), matCopper);
                    primer.rotation.x = Math.PI * 0.5;
                    primer.position.set(rx, ry, halfD + 0.008 * S);
                    animGroup.add(primer);
                }
            }

            const winGeo = makeLatheProfile([
                [0, 0], [L.rLobe * 0.74, 0], [L.rLobe * 0.74, 0.004 * S], [L.rLobe * 0.68, 0.007 * S], [0, 0.007 * S]
            ], 24);
            const winMesh = markNamedPart(makeMesh(`drum_clear_window_${tag}`, winGeo, matWindow, false));
            winMesh.rotation.x = Math.PI * 0.5;
            winMesh.position.set(dx, L.drumCenterY, halfD + 0.011 * S);
            animGroup.add(winMesh);
            winGeo.dispose();
        } else {
            for (let r = 0; r < 6; r++) {
                const ang = (r / 6) * Math.PI * 2;
                const rib = makeMesh(`drum_armor_rib_${tag}_${r + 1}`, ribGeo, matGrip);
                rib.position.set(
                    dx + Math.cos(ang) * L.rLobe * 0.48,
                    L.drumCenterY + Math.sin(ang) * L.rLobe * 0.48,
                    halfD + 0.006 * S
                );
                rib.rotation.z = ang - Math.PI * 0.5;
                animGroup.add(rib);
            }
        }

        const rotorName = L.isTwin ? `rotor_${tag}_pivot` : 'rotor_pivot';
        const rotorPivot = mountPivotAtLocal(rotorName, animGroup, [dx, L.drumCenterY, halfD + 0.016 * S], {
            role: 'winding_rotor',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-360, 360] }
        });

        const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.006 * S],
            [L.rHub, -0.006 * S],
            [L.rHub * 1.06, 0.004 * S],
            [L.rHub * 0.90, 0.016 * S],
            [0, 0.018 * S]
        ], 16));
        const hubMesh = markNamedPart(makeMesh(`winding_hub_${tag}`, hubGeo, matDarkIron));
        hubMesh.rotation.x = Math.PI * 0.5;
        rotorPivot.add(hubMesh);
        hubGeo.dispose();

        const keyBar = makeMesh(`winding_key_${tag}`, makeRoundedBox(L.rHub * 2.15, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.2), matSteel);
        keyBar.position.set(0, 0, 0.014 * S);
        rotorPivot.add(keyBar);

        const keyPin = makeMesh(`winding_cap_${tag}`, new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.010 * S, 8), matFollower);
        keyPin.rotation.x = Math.PI * 0.5;
        keyPin.position.set(0, 0, 0.018 * S);
        rotorPivot.add(keyPin);
    });

    drumCaseGeo.dispose();
    frontBezelGeo.dispose();
    rearPlateGeo.dispose();
    boltGeo.dispose();
    ribGeo.dispose();
    rimBandGeo.dispose();

    const bumperW = L.isTwin ? (L.lobeSpanX * 2 + L.rLobe * 1.10) : (L.rLobe * 1.18);
    const bumperMesh = markNamedPart(makeMesh(
        'drum_base_bumper',
        makeRoundedBox(bumperW, L.bumperH * 1.35, L.drumDepth * 0.96, 0.008 * S, 2, 2.3),
        matRubber
    ));
    bumperMesh.position.set(0, L.bumperH * 0.65, 0);
    animGroup.add(bumperMesh);

    if (L.isTwin) {
        const yokeMesh = markNamedPart(makeMesh(
            'twin_drum_yoke',
            makeRoundedBox(L.lobeSpanX * 1.65, L.rLobe * 1.05, L.drumDepth * 0.88, 0.014 * S, 2, 2.3),
            matTowerPoly
        ));
        yokeMesh.position.set(0, L.drumCenterY + L.rLobe * 0.28, 0);
        animGroup.add(yokeMesh);
    }

    const towerBaseY = L.drumCenterY + L.rLobe * (L.isTwin ? 0.62 : 0.78);
    const towerMesh = markNamedPart(makeMesh(
        'mag_feed_tower',
        makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.010 * S, 2, 2.2, 0.94),
        matTowerPoly
    ));
    towerMesh.position.set(0, towerBaseY + L.towerH * 0.5, 0);
    animGroup.add(towerMesh);

    const collarY = towerBaseY + L.towerH * 0.24;
    const collarMesh = markNamedPart(makeMesh(
        'mag_insertion_collar',
        makeRoundedBox(L.towerW * 1.24, 0.026 * S, L.towerD * 1.22, 0.006 * S, 2, 2.3),
        matRubber
    ));
    collarMesh.position.set(0, collarY, 0);
    animGroup.add(collarMesh);

    for (const [sideIdx, sx] of [-1, 1].entries()) {
        const sideTag = sideIdx === 0 ? 'l' : 'r';
        const gripStrip = makeMesh(
            `tower_grip_${sideTag}`,
            makeRoundedBox(0.010 * S, L.towerH * 0.44, L.towerD * 0.72, 0.003 * S, 1, 2.2),
            matGrip
        );
        gripStrip.position.set(sx * (L.towerW * 0.5 + 0.002 * S), towerBaseY + L.towerH * 0.58, 0);
        animGroup.add(gripStrip);
    }

    const catchRecess = makeMesh(
        'mag_catch_notch',
        makeRecessedPanel(0.012 * S, 0.028 * S, 0.032 * S, 0.004 * S, 0.006 * S, 0.002 * S, { upAxis: '+x' }),
        matSteel
    );
    catchRecess.position.set(L.towerW * 0.5 + 0.002 * S, towerBaseY + L.towerH * 0.74, 0);
    animGroup.add(catchRecess);

    const towerTopY = towerBaseY + L.towerH;
    const feedLipProfile = [
        [-L.towerW * 0.46, 0],
        [-L.towerW * 0.46, 0.026 * S],
        [-L.towerW * 0.22, 0.030 * S],
        [-L.towerW * 0.22, 0.016 * S],
        [L.towerW * 0.22, 0.016 * S],
        [L.towerW * 0.22, 0.030 * S],
        [L.towerW * 0.46, 0.026 * S],
        [L.towerW * 0.46, 0]
    ];
    const feedLipsGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(feedLipProfile, L.towerD * 0.86, 0.003 * S, { axis: 'z', bevelSegments: 2 }));
    const feedLips = markNamedPart(makeMesh('mag_steel_feed_lips', feedLipsGeo, matSteel));
    feedLips.position.set(0, towerTopY - 0.004 * S, 0);
    animGroup.add(feedLips);
    feedLipsGeo.dispose();

    const topRoundCase = markNamedPart(makeMesh('top_cartridge_brass', cartCaseGeo, matBrass));
    topRoundCase.rotation.x = Math.PI * 0.5;
    topRoundCase.position.set(0, towerTopY + 0.018 * S, -0.008 * S);
    animGroup.add(topRoundCase);

    const topRoundTip = makeMesh('top_cartridge_copper', cartTipGeo, matCopper);
    topRoundTip.rotation.x = Math.PI * 0.5;
    topRoundTip.position.set(0, towerTopY + 0.018 * S, -0.008 * S);
    animGroup.add(topRoundTip);

    cartCaseGeo.dispose();
    cartTipGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, towerBaseY + L.towerH * 0.56, L.towerD * 0.5 + 0.005 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-15, 15] }
    });

    const ledHousing = makeMesh(
        'ammo_led_bezel',
        makeRecessedPanel(L.towerW * 0.62, 0.056 * S, 0.012 * S, 0.005 * S, 0.005 * S, 0.002 * S, { upAxis: '+z' }),
        matDarkIron
    );
    corePivot.add(ledHousing);

    for (let s = 0; s < 4; s++) {
        const bar = makeMesh(`ammo_led_bar_${s + 1}`, makeRoundedBox(L.towerW * 0.34, 0.007 * S, 0.006 * S, 0.002 * S, 1, 2.2), matLed, false);
        bar.position.set(0, (-0.016 + s * 0.0108) * S, 0.003 * S);
        corePivot.add(bar);
    }

    const loopAnchorX = L.isTwin ? (L.lobeSpanX + L.rLobe * 0.58) : (L.rLobe * 0.62);
    const pullLoopPts = [
        [loopAnchorX - 0.010 * S, L.bumperH * 0.9, 0],
        [loopAnchorX + 0.028 * S, L.bumperH * 0.7, 0.016 * S],
        [loopAnchorX + 0.044 * S, L.bumperH * 1.4, 0],
        [loopAnchorX + 0.024 * S, L.bumperH * 2.1, -0.014 * S],
        [loopAnchorX - 0.006 * S, L.bumperH * 1.8, 0]
    ];
    const pullLoopGeo = makeTaperedTube(pullLoopPts, 0.0065 * S, 14, 8, { profile: 'strap', aspect: 1.4 });
    const pullLoop = markNamedPart(makeMesh('tactical_pull_loop', pullLoopGeo, matFollower));
    animGroup.add(pullLoop);
    pullLoopGeo.dispose();

    const crimpCollar = makeMesh('pull_loop_crimp', makeRoundedBox(0.018 * S, 0.024 * S, 0.020 * S, 0.004 * S, 1, 2.2), matSteel);
    crimpCollar.position.set(loopAnchorX - 0.004 * S, L.bumperH * 1.35, 0);
    animGroup.add(crimpCollar);

    addSocket('pickup_center', animGroup, [0, L.drumCenterY + L.towerH * 0.25, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_drum_mag_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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