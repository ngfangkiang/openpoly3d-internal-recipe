// Asset: poleyns_knee_cops | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Articulated medieval plate poleyns (knee cops) with hinged upper/lower lames, scalloped outer fan-wings, and rear leather harness.

export const meta = {
    id: 'poleyns_knee_cops',
    name: 'Poleyns (Knee Cops)',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_armor', 'articulated_knee_lames'],
    sceneTags: ['poleyns', 'knee_cops', 'armor', 'medieval', 'knight', 'wearable', 'plate'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_steel', options: ['royal_steel', 'gilded_paladin', 'obsidian_gothic'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.25, step: 0.05 },
        hasGothicFluting: { type: 'boolean', group: 'structure', default: true },
        hasHeraldicCrest: { type: 'boolean', group: 'structure', default: true },
        flexAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Knight Steel', values: { colorway: 'royal_steel', fitClearance: 1.0, hasGothicFluting: true, hasHeraldicCrest: true, flexAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Footman Plain', values: { colorway: 'royal_steel', fitClearance: 0.9, hasGothicFluting: false, hasHeraldicCrest: false, flexAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Gilded Paladin', values: { colorway: 'gilded_paladin', fitClearance: 1.2, hasGothicFluting: true, hasHeraldicCrest: true, flexAmount: 0.2, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Obsidian Vigil', values: { colorway: 'obsidian_gothic', fitClearance: 1.05, hasGothicFluting: true, hasHeraldicCrest: true, flexAmount: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tournament Smooth', values: { colorway: 'gilded_paladin', fitClearance: 1.1, hasGothicFluting: false, hasHeraldicCrest: true, flexAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gothic_pauldrons', 'knight_greaves_sabatons', 'sallet_helmet_visor', 'arming_gauntlets'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeCurvedPatch, makeTaperedTube, makeFaceted,
        makeCanvasDecal, drawCivilizationMotif, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_steel', 'gilded_paladin', 'obsidian_gothic'], 'royal_steel');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.25, 1.0);
    const hasGothicFluting = options.hasGothicFluting !== undefined ? Boolean(options.hasGothicFluting) : true;
    const hasHeraldicCrest = options.hasHeraldicCrest !== undefined ? Boolean(options.hasHeraldicCrest) : true;
    const flexAmount = clamp(options.flexAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, hasGothicFluting, hasHeraldicCrest, flexAmount, nightMode, scale: S });

    const PALETTES = {
        royal_steel: { plate: '#B8C4D0', brass: '#D4A24C', iron: '#3A414A', leather: '#5A3A22', pad: '#4A3228', gem: '#2F6FD6', glow: '#00E5FF', heraldBg: '#23395D' },
        gilded_paladin: { plate: '#DDE4EC', brass: '#E2B44F', iron: '#525964', leather: '#6E4726', pad: '#7B2D36', gem: '#FF9E2C', glow: '#FF9E2C', heraldBg: '#7A202B' },
        obsidian_gothic: { plate: '#3A414A', brass: '#C49240', iron: '#262B32', leather: '#382518', pad: '#2C232A', gem: '#FF3B6B', glow: '#FF3B6B', heraldBg: '#2A1B2E' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_steel;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const L = strictLayout({
        S,
        stanceHalfX: Math.max(0.145 * S, (clr.collarHalfW || 0.14) * 0.62 * S),
        rKnee: 0.072 * S * fitClearance,
        copW: 0.155 * S * fitClearance,
        copH: 0.150 * S,
        copThick: 0.014 * S,
        copFrontZ: 0.078 * S * fitClearance,
        lameW: 0.146 * S * fitClearance,
        lameH: 0.068 * S,
        lameThick: 0.011 * S,
        wingW: 0.115 * S,
        wingH: 0.145 * S,
        wingThick: 0.011 * S,
        rRivet: 0.0085 * S,
        rGem: 0.022 * S,
        rMedallion: 0.028 * S,
        strapThick: 0.009 * S
    });

    const matPlate = makeMat('mat_plate_steel', 'primary_surface', {
        color: pal.plate, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matIron = makeMat('mat_dark_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.84,
        microTexture: true, microKind: 'metal'
    });
    const matLeather = makeMat('mat_leather_strap', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.04,
        microTexture: true, microKind: 'leather'
    });
    const matPad = makeMat('mat_gambeson_pad', 'cloth_accent', {
        color: pal.pad, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_crest_gem', 'emissive_core', {
        color: pal.gem, roughness: 0.10, metalness: 0.15,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matWaxSeal = makeMat('mat_wax_seal', 'cloth_accent', {
        color: '#A82834', roughness: 0.46, metalness: 0.04
    });

    const matHeraldry = makeCanvasDecal('mat_heraldry_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.heraldBg,
            primaryColor: pal.brass,
            accentColor: pal.plate,
            transparentBg: false
        });
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.32 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_steel;
        if (matByName.mat_plate_steel) matByName.mat_plate_steel.color.set(p.plate);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
        if (matByName.mat_leather_strap) matByName.mat_leather_strap.color.set(p.leather);
        if (matByName.mat_gambeson_pad) matByName.mat_gambeson_pad.color.set(p.pad);
        if (matByName.mat_crest_gem) {
            matByName.mat_crest_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_crest_gem, p.glow, 0.22);
            setNightEmissive(matByName.mat_crest_gem, p.glow, 1.35);
        }
    });

    const wingShapePts = [
        [0.0, -0.46 * L.wingH],
        [0.38 * L.wingW, -0.50 * L.wingH],
        [0.84 * L.wingW, -0.34 * L.wingH],
        [1.00 * L.wingW, -0.06 * L.wingH],
        [0.92 * L.wingW, 0.26 * L.wingH],
        [0.54 * L.wingW, 0.48 * L.wingH],
        [0.0, 0.44 * L.wingH]
    ];

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rivetCapGeo = new THREE.CylinderGeometry(L.rRivet * 1.15, L.rRivet * 1.15, 0.004 * S, 8);
    rivetCapGeo.rotateX(Math.PI * 0.5);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const unitRoot = markNamedPart(makeGroup(`poleyn_${side}_group`));
        unitRoot.position.set(sgn * L.stanceHalfX, 0, 0);
        animGroup.add(unitRoot);

        // 1. Primary Domed Knee Cop Shell + Inner Quilted Gambeson Liner
        const copGeo = makeCurvedPatch(L.copW, L.copH, L.copThick, 5.2 / S, 4.4 / S, { segX: 14, segY: 12, oval: 0.72 });
        const copMesh = markNamedPart(makeMesh(`poleyn_cop_${side}`, copGeo, matPlate));
        copMesh.position.set(0, 0, L.copFrontZ);
        unitRoot.add(copMesh);

        const linerGeo = makeCurvedPatch(L.copW * 0.90, L.copH * 0.92, 0.015 * S, 5.0 / S, 4.0 / S, { segX: 10, segY: 8, oval: 0.65 });
        const linerMesh = makeMesh(`poleyn_liner_${side}`, linerGeo, matPad);
        linerMesh.position.set(0, 0, L.copFrontZ - 0.016 * S);
        unitRoot.add(linerMesh);

        // Vertical Medial Keel Ridge (iconic 15th-c Gothic deflection ridge)
        const keelPts = [
            [0, -L.copH * 0.46, L.copFrontZ - 0.016 * S],
            [0, -L.copH * 0.20, L.copFrontZ + 0.014 * S],
            [0, 0, L.copFrontZ + 0.022 * S],
            [0, L.copH * 0.20, L.copFrontZ + 0.014 * S],
            [0, L.copH * 0.46, L.copFrontZ - 0.016 * S]
        ];
        const keelMesh = makeMesh(`poleyn_keel_${side}`, makeTaperedTube(keelPts, [0.007 * S, 0.012 * S, 0.015 * S, 0.012 * S, 0.007 * S], 14, 8, { profile: 'd_trim', aspect: 1.2, normalHint: [0, 0, 1] }), matBrass);
        unitRoot.add(keelMesh);

        // Rolled Upper & Lower Brass Trim Borders on Main Cop
        for (const yDir of [1, -1]) {
            const trimPts = [];
            for (let i = 0; i <= 8; i++) {
                const t = (i / 8) * 2 - 1;
                const x = t * L.copW * 0.46;
                const z = L.copFrontZ + 0.005 * S - (t * t) * 0.036 * S;
                const y = yDir * (L.copH * 0.43 - (t * t) * 0.012 * S);
                trimPts.push([x, y, z]);
            }
            const trimTag = yDir > 0 ? 'top' : 'bot';
            unitRoot.add(makeMesh(`poleyn_cop_trim_${trimTag}_${side}`, makeTaperedTube(trimPts, 0.0065 * S, 12, 8), matBrass));
        }

        // 4 Chunky Corner Rivets on Main Cop
        const rivetOffsets = [
            [-0.36 * L.copW, 0.30 * L.copH, L.copFrontZ - 0.014 * S],
            [0.36 * L.copW, 0.30 * L.copH, L.copFrontZ - 0.014 * S],
            [-0.36 * L.copW, -0.30 * L.copH, L.copFrontZ - 0.014 * S],
            [0.36 * L.copW, -0.30 * L.copH, L.copFrontZ - 0.014 * S]
        ];
        rivetOffsets.forEach(([rx, ry, rz], idx) => {
            const riv = makeMesh(`poleyn_rivet_${idx + 1}_${side}`, rivetGeo, matBrass);
            riv.position.set(rx, ry, rz);
            unitRoot.add(riv);
        });

        // Optional Gothic Fluted Radiating Ribs on Main Cop
        if (hasGothicFluting) {
            for (const fDir of [-1, 1]) {
                const flutePts = [
                    [fDir * 0.016 * S, 0, L.copFrontZ + 0.016 * S],
                    [fDir * 0.036 * S, 0.018 * S, L.copFrontZ + 0.004 * S],
                    [fDir * 0.056 * S, 0.034 * S, L.copFrontZ - 0.018 * S]
                ];
                unitRoot.add(makeMesh(`poleyn_flute_up_${fDir > 0 ? 'a' : 'b'}_${side}`, makeTaperedTube(flutePts, [0.006 * S, 0.005 * S, 0.0035 * S], 8, 6), matBrass));
                const fluteLowPts = [
                    [fDir * 0.016 * S, 0, L.copFrontZ + 0.016 * S],
                    [fDir * 0.036 * S, -0.018 * S, L.copFrontZ + 0.004 * S],
                    [fDir * 0.056 * S, -0.034 * S, L.copFrontZ - 0.018 * S]
                ];
                unitRoot.add(makeMesh(`poleyn_flute_dn_${fDir > 0 ? 'a' : 'b'}_${side}`, makeTaperedTube(fluteLowPts, [0.006 * S, 0.005 * S, 0.0035 * S], 8, 6), matBrass));
            }
        }

        // Optional Central Heraldic Boss & Glowing Arcane Gem
        if (hasHeraldicCrest) {
            const bossBezel = makeMesh(`poleyn_boss_bezel_${side}`, makeRoundedBox(0.056 * S, 0.056 * S, 0.018 * S, 0.012 * S, 2, 2.4), matBrass);
            bossBezel.position.set(0, 0, L.copFrontZ + 0.016 * S);
            bossBezel.rotation.z = Math.PI * 0.25;
            unitRoot.add(bossBezel);

            if (side === 'l') {
                const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', unitRoot, [0, 0, L.copFrontZ + 0.028 * S], {
                    role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
                    idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
                }));
                corePivot.add(makeMesh('poleyn_core_gem_l', makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), matGem, false));
            } else {
                const gemR = makeMesh('poleyn_core_gem_r', makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), matGem, false);
                gemR.position.set(0, 0, L.copFrontZ + 0.028 * S);
                unitRoot.add(gemR);
            }
        }

        // 2. Hinged Upper Lame (Cuisse Articulation)
        const upperPivot = markNamedPart(mountPivotAtLocal(`upper_lame_${side}_pivot`, unitRoot, [0, L.copH * 0.42, L.copFrontZ - 0.022 * S], {
            role: 'upper_lame_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 12] }
        }));
        const upperOffset = makeOffsetGroup(upperPivot, `upper_lame_${side}_offset`, { rot: [-flexAmount * 0.34, 0, 0] });

        const upLameGeo = makeCurvedPatch(L.lameW, L.lameH, L.lameThick, 4.6 / S, 1.4 / S, { segX: 12, segY: 6, oval: 0.28 });
        const upLameMesh = makeMesh(`poleyn_upper_lame_${side}`, upLameGeo, matPlate);
        upLameMesh.position.set(0, L.lameH * 0.46, 0.008 * S);
        upperOffset.add(upLameMesh);

        const upTrimPts = [];
        for (let i = 0; i <= 8; i++) {
            const t = (i / 8) * 2 - 1;
            upTrimPts.push([t * L.lameW * 0.47, L.lameH * 0.88, 0.012 * S - (t * t) * 0.028 * S]);
        }
        upperOffset.add(makeMesh(`poleyn_upper_trim_${side}`, makeTaperedTube(upTrimPts, 0.006 * S, 10, 8), matBrass));

        const upTab = makeMesh(`poleyn_upper_tab_${side}`, makeRoundedBox(0.032 * S, 0.042 * S, 0.012 * S, 0.004 * S, 2, 2.2), matLeather);
        upTab.position.set(0, L.lameH * 1.04, 0.006 * S);
        const upBuckle = makeMesh(`poleyn_upper_buckle_${side}`, makeRoundedBox(0.038 * S, 0.022 * S, 0.015 * S, 0.004 * S, 2, 2.2), matBrass);
        upBuckle.position.set(0, L.lameH * 1.06, 0.008 * S);
        upperOffset.add(upTab, upBuckle);

        // 3. Hinged Lower Lame (Greave Articulation)
        const lowerPivot = markNamedPart(mountPivotAtLocal(`lower_lame_${side}_pivot`, unitRoot, [0, -L.copH * 0.42, L.copFrontZ - 0.022 * S], {
            role: 'lower_lame_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-12, 32] }
        }));
        const lowerOffset = makeOffsetGroup(lowerPivot, `lower_lame_${side}_offset`, { rot: [flexAmount * 0.38, 0, 0] });

        const lowLameGeo = makeCurvedPatch(L.lameW * 0.96, L.lameH, L.lameThick, 4.8 / S, 1.5 / S, { segX: 12, segY: 6, oval: 0.30 });
        const lowLameMesh = makeMesh(`poleyn_lower_lame_${side}`, lowLameGeo, matPlate);
        lowLameMesh.position.set(0, -L.lameH * 0.46, 0.008 * S);
        lowerOffset.add(lowLameMesh);

        const lowTrimPts = [];
        for (let i = 0; i <= 8; i++) {
            const t = (i / 8) * 2 - 1;
            lowTrimPts.push([t * L.lameW * 0.45, -L.lameH * 0.88, 0.012 * S - (t * t) * 0.026 * S]);
        }
        lowerOffset.add(makeMesh(`poleyn_lower_trim_${side}`, makeTaperedTube(lowTrimPts, 0.006 * S, 10, 8), matBrass));

        if (hasGothicFluting) {
            const subLameGeo = makeCurvedPatch(L.lameW * 0.88, L.lameH * 0.80, L.lameThick * 0.92, 5.0 / S, 1.2 / S, { segX: 10, segY: 6, oval: 0.38 });
            const subLameMesh = makeMesh(`poleyn_lower_sublame_${side}`, subLameGeo, matIron);
            subLameMesh.position.set(0, -L.lameH * 1.12, 0.002 * S);
            lowerOffset.add(subLameMesh);
        }

        // 4. Hinged Outer Scalloped Side Wing (Protects Outer Knee Ligament)
        const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${side}_pivot`, unitRoot, [sgn * L.copW * 0.44, 0, L.copFrontZ - 0.036 * S], {
            role: 'side_wing_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: side === 'l' ? { y: [-24, 16] } : { y: [-16, 24] }
        }));
        const wingAngleY = sgn * (0.68 + flexAmount * 0.16);
        const wingOffset = makeOffsetGroup(wingPivot, `wing_${side}_offset`, { rot: [0, wingAngleY, 0] });

        const mirroredWingPts = side === 'l'
            ? wingShapePts
            : wingShapePts.slice().reverse().map(([px, py]) => [-px, py]);
        const wingGeo = makeBeveledExtrude(mirroredWingPts, L.wingThick, 0.003 * S, {
            axis: 'z', cornerRadius: 0.008 * S, cornerSegments: 2, bevelSegments: 2
        });
        const wingMesh = makeMesh(`poleyn_wing_${side}`, wingGeo, matPlate);
        wingOffset.add(wingMesh);

        const hingeBoss = makeMesh(`poleyn_wing_hinge_${side}`, makeRoundedBox(0.024 * S, 0.054 * S, 0.022 * S, 0.006 * S, 2, 2.2), matBrass);
        hingeBoss.position.set(sgn * 0.006 * S, 0, 0.002 * S);
        wingOffset.add(hingeBoss);

        const wingRimPts = mirroredWingPts.map(([px, py]) => [px * 0.94, py * 0.94, L.wingThick * 0.55]);
        wingOffset.add(makeMesh(`poleyn_wing_rim_${side}`, makeTaperedTube(wingRimPts, 0.005 * S, 16, 6), matBrass));

        if (hasGothicFluting) {
            for (const ang of [-0.42, 0, 0.42]) {
                const ribPts = [
                    [sgn * 0.015 * S, 0, L.wingThick * 0.58],
                    [sgn * 0.82 * L.wingW * Math.cos(ang), 0.72 * L.wingW * Math.sin(ang), L.wingThick * 0.55]
                ];
                wingOffset.add(makeMesh(`poleyn_wing_rib_${Math.round((ang + 1) * 10)}_${side}`, makeTaperedTube(ribPts, [0.0055 * S, 0.003 * S], 6, 6), matBrass));
            }
        }

        if (hasHeraldicCrest) {
            const medPlate = makeMesh(`poleyn_wing_medallion_${side}`, makeRoundedBox(L.rMedallion * 2.0, L.rMedallion * 2.0, 0.012 * S, 0.004 * S, 2, 2.2), matBrass);
            medPlate.position.set(sgn * L.wingW * 0.48, 0, L.wingThick * 0.56);
            wingOffset.add(medPlate);
            mountSurfaceDecal(`poleyn_wing_heraldry_${side}`, medPlate, matHeraldry, [L.rMedallion * 1.76, L.rMedallion * 1.76], {
                face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: wingOffset
            });
        }

        // 5. Rear Leather Straps & Brass Buckles (Back-3/4 & Top-Down Polish)
        for (const strapY of [0.036 * S, -0.036 * S]) {
            const strapPts = [];
            const samples = 12;
            for (let i = 0; i <= samples; i++) {
                const u = i / samples;
                const ang = Math.PI * 0.16 + u * (Math.PI * 0.68);
                const x = Math.cos(ang) * (L.rKnee + 0.008 * S);
                const z = -Math.sin(ang) * (L.rKnee + 0.012 * S) + 0.016 * S;
                strapPts.push([x, strapY, z]);
            }
            const tag = strapY > 0 ? 'up' : 'dn';
            const strapMesh = makeMesh(`poleyn_strap_${tag}_${side}`, makeTaperedTube(strapPts, 0.011 * S, 16, 8, {
                profile: 'strap', aspect: 0.36, normalHint: [0, 1, 0]
            }), matLeather);
            unitRoot.add(strapMesh);

            const buckleFrame = makeMesh(`poleyn_buckle_${tag}_${side}`, makeRoundedBox(0.032 * S, 0.026 * S, 0.014 * S, 0.004 * S, 2, 2.2), matBrass);
            buckleFrame.position.set(0, strapY, -L.rKnee + 0.002 * S);
            const bucklePin = makeMesh(`poleyn_buckle_pin_${tag}_${side}`, makeRoundedBox(0.006 * S, 0.024 * S, 0.018 * S, 0.002 * S, 1, 2.0), matIron);
            bucklePin.position.set(0.004 * S, strapY, -L.rKnee - 0.002 * S);
            unitRoot.add(buckleFrame, bucklePin);
        }

        // 6. Asymmetric Artisan Detail (Left Poleyn Armorer Hallmark & Wax Purity Seal)
        if (side === 'l') {
            const hallmark = makeMesh('poleyn_armorer_hallmark_l', makeRoundedBox(0.026 * S, 0.016 * S, 0.008 * S, 0.003 * S, 2, 2.2), matBrass);
            hallmark.position.set(-L.copW * 0.24, -L.copH * 0.16, L.copFrontZ + 0.004 * S);
            const waxSeal = makeMesh('poleyn_purity_seal_l', rivetCapGeo, matWaxSeal);
            waxSeal.scale.set(1.5, 1.5, 1.2);
            waxSeal.position.set(L.copW * 0.32, -L.copH * 0.12, L.copFrontZ - 0.002 * S);
            unitRoot.add(hallmark, waxSeal);
        }

        addCollider({
            name: `col_poleyn_${side}`, type: 'box', parentNode: unitRoot,
            center: [sgn * 0.025 * S, 0, 0.012 * S],
            halfExtents: [L.copW * 0.68, L.copH * 0.92, L.rKnee * 1.15],
            layer: 'equipment'
        });
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {}
    });
}