// Asset: mechanical_scorpion_siege_mount | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Mechanical Scorpion Siege-Mount — 8-legged articulated arachnid walker mount with siege-cannon stinger tail & twin hydraulic pincers

export const meta = {
    id: 'mechanical_scorpion_siege_mount',
    name: 'Mechanical Scorpion Siege-Mount',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets', 'siege_artillery'],
    sceneTags: ['mount', 'scorpion', 'mechanical', 'siege', 'arachnid', 'steampunk'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_brass', options: ['imperial_brass', 'ironclad_slate', 'obsidian_siege'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.68, min: 1.48, max: 1.90, step: 0.06 },
        tailArcScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Imperial Siege Scorpion',
            values: { colorway: 'imperial_brass', accentColor: '', bodyLength: 1.68, tailArcScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stripped Recon Frame',
            values: { colorway: 'ironclad_slate', accentColor: '', bodyLength: 1.48, tailArcScale: 0.85, armorTier: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Fortress Bombardier',
            values: { colorway: 'imperial_brass', accentColor: '#FF9E2C', bodyLength: 1.90, tailArcScale: 1.20, armorTier: 3, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Obsidian Night-Stalker',
            values: { colorway: 'obsidian_siege', accentColor: '#00E5FF', bodyLength: 1.72, tailArcScale: 1.05, armorTier: 2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Ironclad Outrider',
            values: { colorway: 'ironclad_slate', accentColor: '#FF3B6B', bodyLength: 1.60, tailArcScale: 1.15, armorTier: 1, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['ironclad_siege_rider', 'brass_siege_lance', 'fortress_war_gate', 'steam_ammo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint,
        makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll,
        buildMechanicalLeg, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_brass', 'ironclad_slate', 'obsidian_siege'], 'imperial_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.48, 1.90, 1.68);
    const tailArcScale = clamp(options.tailArcScale, 0.85, 1.20, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, tailArcScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        imperial_brass: {
            carapace: '#C8943E',
            chassis: '#3A414A',
            trim: '#8E6334',
            steel: '#B8C4D0',
            leather: '#5A3A22',
            canvas: '#8F3D38',
            rubber: '#262A30',
            core: '#FF9E2C'
        },
        ironclad_slate: {
            carapace: '#5E6B7A',
            chassis: '#2E333B',
            trim: '#D4A24C',
            steel: '#C4CED8',
            leather: '#4A3224',
            canvas: '#4D6654',
            rubber: '#23272D',
            core: '#00E5FF'
        },
        obsidian_siege: {
            carapace: '#2D323D',
            chassis: '#1E222A',
            trim: '#C98A3A',
            steel: '#8C96A4',
            leather: '#3B2820',
            canvas: '#5C3042',
            rubber: '#1B1E24',
            core: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_brass;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.36 * S,
        chestRy: 0.28 * S,
        hipY: 0.78 * S,
        saddleZ: 0.04 * S,
        headLen: 0.44 * S,
        tailScale: tailArcScale * S,
        footPadH: 0.046 * S,
        stirrupDrop: 0.34 * S,
        frontLegZ: bodyLength * 0.24 * S,
        rearLegZ: -bodyLength * 0.27 * S
    });

    const matCarapace = makeMat('mat_scorpion_carapace', 'primary_surface', {
        color: pal.carapace, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matChassis = makeMat('mat_scorpion_chassis', 'metal_hardware', {
        color: pal.chassis, roughness: 0.36, metalness: 0.56, hdrMetalness: 0.88, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_scorpion_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_scorpion_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matLeather = makeMat('mat_scorpion_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matCanvas = makeMat('mat_scorpion_canvas', 'cloth_accent', {
        color: pal.canvas, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRubber = makeMat('mat_scorpion_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_scorpion_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matCore = makeMat('mat_scorpion_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matInsignia = makeCanvasDecal('mat_scorpion_insignia', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#23272E';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 14;
        ctx.strokeStyle = '#D4A24C';
        ctx.stroke();
        ctx.lineWidth = 4;
        ctx.strokeStyle = '#F2D08B';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.82, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E6B84C';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.58);
        ctx.lineTo(cx + r * 0.24, cy - r * 0.08);
        ctx.lineTo(cx + r * 0.10, cy + r * 0.30);
        ctx.lineTo(cx - r * 0.10, cy + r * 0.30);
        ctx.lineTo(cx - r * 0.24, cy - r * 0.08);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 52px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SG-07', cx, cy + r * 0.52, r * 1.15);
    }, { size: 512, clipCircle: true, roughness: 0.42, metalness: 0.20 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_brass;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_scorpion_carapace) matByName.mat_scorpion_carapace.color.set(p.carapace);
        if (matByName.mat_scorpion_chassis) matByName.mat_scorpion_chassis.color.set(p.chassis);
        if (matByName.mat_scorpion_trim) matByName.mat_scorpion_trim.color.set(p.trim);
        if (matByName.mat_scorpion_steel) matByName.mat_scorpion_steel.color.set(p.steel);
        if (matByName.mat_scorpion_leather) matByName.mat_scorpion_leather.color.set(p.leather);
        if (matByName.mat_scorpion_canvas) matByName.mat_scorpion_canvas.color.set(p.canvas);
        if (matByName.mat_scorpion_core) {
            matByName.mat_scorpion_core.color.set(g);
            setDayEmissive(matByName.mat_scorpion_core, g, 0.35);
            setNightEmissive(matByName.mat_scorpion_core, g, 1.55);
        }
    });

    // ---- 1. Primary Body Pivot & 3-Zone Biomechanical Armored Torso ----
    const bodyPivot = markNamedPart(mountPivotAtLocal('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.92, 0.84, 0.03 * S, {
        dorsalRidge: 0.05, sternalKeel: 0.08, bellyFlat: 0.22
    });
    const torsoMesh = markNamedPart(makeMesh('scorpion_chassis_hull', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matChassis));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.72);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.74);

    // Front armored glacis plate + circular siege insignia decal
    const glacisW = sFront.rx * 1.48;
    const glacisD = 0.28 * S;
    const glacisMesh = markNamedPart(makeMesh('scorpion_front_glacis', makeRoundedBox(glacisW, 0.055 * S, glacisD, 0.016 * S, 2, 2.3, 0.86), matCarapace));
    glacisMesh.position.set(0, sFront.topY + 0.014 * S, L.halfL * 0.56);
    glacisMesh.rotation.x = 0.22;
    bodyPivot.add(glacisMesh);
    mountSurfaceDecal('scorpion_glacis_emblem', glacisMesh, matInsignia, [0.16 * S, 0.16 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: 'auto'
    });

    // Ventral armored keel & underbelly boiler ribs
    const keelGeo = makeRoundedBox(sMid.rx * 0.78, 0.07 * S, L.len * 0.68, 0.02 * S, 2, 2.4);
    const keelMesh = makeMesh('scorpion_ventral_keel', keelGeo, matTrim);
    keelMesh.position.set(0, sMid.botY + 0.01 * S, 0);
    bodyPivot.add(keelMesh);
    keelGeo.dispose();

    // Overlapping dorsal carapace tergite plates (respecting |z - saddleZ| > 0.16 * S seat clearance!)
    if (armorTier >= 2) {
        const tergiteZList = [-L.halfL * 0.56, -L.halfL * 0.34, L.halfL * 0.34];
        for (const [idx, tz] of tergiteZList.entries()) {
            const st = torsoSpec.evalAtZ(tz);
            const plateW = st.rx * 1.88;
            const plateD = 0.20 * S;
            const plate = makeMesh(`carapace_tergite_${idx}`, makeRoundedBox(plateW, 0.052 * S, plateD, 0.016 * S, 2, 2.3, 0.90), matCarapace);
            plate.position.set(0, st.topY + 0.016 * S, tz);
            plate.rotation.x = idx === 2 ? 0.12 : -0.14;
            bodyPivot.add(plate);
            for (const sgn of [-1, 1]) {
                const rivet = makeMesh(`tergite_rivet_${idx}_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032 * S, 0.026 * S, 0.032 * S, 0.008 * S, 1, 2.4), matTrim);
                rivet.position.set(sgn * (plateW * 0.36), st.topY + 0.042 * S, tz);
                bodyPivot.add(rivet);
            }
        }
    }

    // Rear twin boiler exhaust stacks & glowing furnace core vent (back-3/4 focal polish)
    const rExhaust = 0.042 * S;
    const exhaustProfile = [
        [0, 0], [rExhaust * 1.18, 0], [rExhaust * 1.18, 0.04 * S],
        [rExhaust * 0.92, 0.06 * S], [rExhaust * 0.88, 0.24 * S],
        [rExhaust * 1.12, 0.26 * S], [rExhaust * 1.12, 0.30 * S], [0, 0.30 * S]
    ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pipe = makeMesh(`rear_exhaust_${side}`, makeLatheProfile(exhaustProfile, 12), matTrim);
        pipe.position.set(sgn * (sRear.rx * 0.68), sRear.topY - 0.04 * S, -L.halfL * 0.56);
        pipe.rotation.set(-0.32, 0, -sgn * 0.24);
        bodyPivot.add(pipe);
        const vent = makeMesh(`flank_furnace_vent_${side}`, makeRoundedBox(0.036 * S, 0.075 * S, 0.18 * S, 0.01 * S, 1, 2.4), matCore);
        vent.position.set(sgn * (sRear.rx * 0.94), sRear.cy + 0.02 * S, -L.halfL * 0.42);
        bodyPivot.add(vent);
    }

    // ---- 2. Mechanical Arachnid Head, Multi-Ocular Optics & Chelicerae Jaw ----
    const headSpec = {
        headProfile: 'arthropod_insect',
        headLen: L.headLen,
        craniumW: 0.34 * S,
        craniumH: 0.22 * S,
        snoutW: 0.22 * S,
        snoutH: 0.14 * S,
        snoutDrop: 0.02 * S
    };
    const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', bodyPivot, [0, sFront.cy + 0.01 * S, L.halfL * 0.78], {
        role: 'head_look', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 22], y: [-35, 35], z: [-15, 15] }
    }));
    const headMesh = markNamedPart(makeMesh('scorpion_head_hull', makeCreatureHeadLoft(headSpec), matChassis));
    headPivot.add(headMesh);

    if (armorTier >= 2) {
        headPivot.add(makeMesh('scorpion_head_chamfron', makeConformedHeadArmor(headSpec, {
            tStart: 0.10, tEnd: 0.72, clearance: 0.012 * S, thickness: 0.018 * S, spanAngleDeg: 74
        }), matCarapace));
    }

    // 4 multi-ocular optical sensor lenses evaluated strictly on headSpec surface
    const rEyeMain = 0.044 * S;
    const rEyeSec = 0.026 * S;
    const eyeSpecs = [
        { tag: 'main_l', u: 0.64, theta: 34, rad: rEyeMain },
        { tag: 'main_r', u: 0.64, theta: -34, rad: rEyeMain },
        { tag: 'sec_l', u: 0.46, theta: 56, rad: rEyeSec },
        { tag: 'sec_r', u: 0.46, theta: -56, rad: rEyeSec }
    ];
    for (const es of eyeSpecs) {
        const pt = evalCreatureHeadPoint(headSpec, es.u, es.theta, 0.006 * S);
        const bezel = makeMesh(`optic_bezel_${es.tag}`, makeLatheProfile([
            [0, 0], [es.rad * 1.18, 0], [es.rad * 1.24, es.rad * 0.42], [es.rad * 0.96, es.rad * 0.56], [0, es.rad * 0.56]
        ], 12), matTrim);
        bezel.position.set(...pt);
        bezel.rotation.set(Math.PI * 0.5, 0, -(es.theta * Math.PI / 180) * 0.65);
        headPivot.add(bezel);
        const coreLens = makeMesh(`optic_core_${es.tag}`, makeLatheProfile([
            [0, 0], [es.rad * 0.82, 0], [es.rad * 0.74, es.rad * 0.46], [0, es.rad * 0.62]
        ], 12), matCore);
        coreLens.position.set(...pt);
        coreLens.rotation.copy(bezel.rotation);
        headPivot.add(coreLens);
        const dome = makeMesh(`optic_glass_${es.tag}`, makeLatheProfile([
            [0, 0], [es.rad * 0.92, 0], [es.rad * 0.84, es.rad * 0.55], [0, es.rad * 0.78]
        ], 12), matGlass);
        dome.position.set(...pt);
        dome.rotation.copy(bezel.rotation);
        headPivot.add(dome);
    }

    // Articulated chelicerae jaw_pivot tucked cleanly under upper visor
    const jawPivot = markNamedPart(mountPivotAtLocal('jaw_pivot', headPivot, [0, -0.055 * S, L.headLen * 0.46], {
        role: 'jaw_open', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 32] }
    }));
    const mandiblePts = [
        [0, 0], [0.16 * S, 0.02 * S], [0.22 * S, 0.06 * S], [0.18 * S, 0.09 * S],
        [0.10 * S, 0.07 * S], [0.06 * S, 0.09 * S], [0, 0.05 * S]
    ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const mand = makeMesh(`chelicera_${side}`, makeBeveledExtrude(mandiblePts, 0.036 * S, 0.008 * S, { axis: 'x', bevelSegments: 2 }), matSteel);
        mand.position.set(sgn * 0.065 * S, -0.02 * S, 0);
        mand.rotation.y = -sgn * 0.24;
        jawPivot.add(mand);
    }

    // ---- 3. Eight Articulated Mechanical Scorpion Legs (4 Pairs via buildMechanicalLeg) ----
    const legZFracs = [0.46, 0.14, -0.18, -0.50];
    const legZSplays = [0.24 * S, 0.08 * S, -0.10 * S, -0.26 * S];
    const legOutKnee = [0.36 * S, 0.40 * S, 0.40 * S, 0.36 * S];
    const legOutFoot = [0.58 * S, 0.64 * S, 0.64 * S, 0.58 * S];
    let computedLegLen = L.hipY;

    const rKneeDrum = 0.058 * S;
    const kneeDrumProfile = [
        [0, -0.048 * S], [rKneeDrum, -0.048 * S], [rKneeDrum * 1.12, -0.024 * S],
        [rKneeDrum * 1.12, 0.024 * S], [rKneeDrum, 0.048 * S], [0, 0.048 * S]
    ];

    for (let i = 0; i < 4; i++) {
        const zRoot = L.halfL * legZFracs[i];
        const sLeg = torsoSpec.evalAtZ(zRoot);
        const coxaY = sLeg.cy - sLeg.ry * 0.22;
        const kneeY = sLeg.cy + 0.15 * S;
        const footY = -L.hipY + L.footPadH;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const prefix = `leg_${side}${i + 1}`;
            const coxaPos = [sgn * (sLeg.rx * 0.80), coxaY, zRoot];
            const kneePos = [sgn * (sLeg.rx + legOutKnee[i]), kneeY, zRoot + legZSplays[i] * 0.46];
            const footPos = [sgn * (sLeg.rx + legOutFoot[i]), footY, zRoot + legZSplays[i]];

            const leg = buildMechanicalLeg(prefix, bodyPivot, {
                coxaPos, kneePos, footPos,
                includeFemurPivot: true,
                includeAnklePivot: false,
                coxaLimitsDeg: { y: [-24, 24] },
                femurLimitsDeg: { x: [-28, 28], z: [-24, 24] },
                kneeLimitsDeg: { x: [-35, 35], z: [-32, 32] }
            });
            if (i === 0 && side === 'l') computedLegLen = leg.legLength;

            // Coxa bolted housing drum
            const coxaHousing = makeMesh(`${prefix}_coxa_housing`, makeRoundedBox(0.11 * S, 0.11 * S, 0.12 * S, 0.026 * S, 1, 2.3), matTrim);
            leg.coxaPivot.add(coxaHousing);

            // Femur strut + dorsal armor plate
            makeStrutBetween(`${prefix}_femur_strut`, [0, 0, 0], leg.femurEndLocal, [0.044 * S, 0.036 * S], matChassis, {
                embed: 0.02 * S, radialSeg: 8, parent: leg.femurHost
            });
            const femurMid = [leg.femurEndLocal[0] * 0.5, leg.femurEndLocal[1] * 0.5 + 0.036 * S, leg.femurEndLocal[2] * 0.5];
            const femurPlate = makeMesh(`${prefix}_femur_armor`, makeRoundedBox(0.088 * S, 0.048 * S, leg.femurLength * 0.72, 0.014 * S, 1, 2.3), matCarapace);
            femurPlate.position.set(...femurMid);
            femurPlate.lookAt(
                leg.femurEndLocal[0], leg.femurEndLocal[1] + 0.036 * S, leg.femurEndLocal[2]
            );
            leg.femurHost.add(femurPlate);

            // Knee rotary drum + brass cap
            const kneeDrum = makeMesh(`${prefix}_knee_drum`, makeLatheProfile(kneeDrumProfile, 10), matTrim);
            kneeDrum.rotation.z = Math.PI * 0.5;
            leg.kneePivot.add(kneeDrum);

            // Tibia lower strut + armored shin greave (tier >= 2)
            makeStrutBetween(`${prefix}_tibia_strut`, [0, 0, 0], leg.footEndLocal, [0.042 * S, 0.026 * S], matChassis, {
                embed: 0.02 * S, radialSeg: 8, parent: leg.kneePivot
            });
            if (armorTier >= 2) {
                const shinMid = [leg.footEndLocal[0] * 0.44, leg.footEndLocal[1] * 0.44, leg.footEndLocal[2] * 0.44];
                const shinGuard = makeMesh(`${prefix}_shin_guard`, makeRoundedBox(0.082 * S, 0.056 * S, leg.tibiaLength * 0.58, 0.014 * S, 1, 2.3, 0.78), matCarapace);
                shinGuard.position.set(...shinMid);
                shinGuard.lookAt(...leg.footEndLocal);
                leg.kneePivot.add(shinGuard);
            }

            // Grounded siege foot pad + vulcanized rubber sole planted flush on y = 0
            const footPad = makeMesh(`${prefix}_foot_pad`, makeRoundedBox(0.11 * S, L.footPadH * 1.15, 0.13 * S, 0.018 * S, 1, 2.4), matRubber);
            footPad.position.set(leg.footEndLocal[0], leg.footEndLocal[1] - L.footPadH * 0.45, leg.footEndLocal[2]);
            leg.kneePivot.add(footPad);
            const footCap = makeMesh(`${prefix}_foot_cap`, makeRoundedBox(0.095 * S, 0.042 * S, 0.105 * S, 0.014 * S, 1, 2.4), matSteel);
            footCap.position.set(leg.footEndLocal[0], leg.footEndLocal[1] + 0.014 * S, leg.footEndLocal[2]);
            leg.kneePivot.add(footCap);
        }
    }

    // ---- 4. Twin Articulated Hydraulic Siege Pincer Arms (Pedipalps) ----
    const outerClawPts = [
        [0, -0.04 * S], [0.22 * S, -0.06 * S], [0.40 * S, -0.01 * S], [0.46 * S, 0.04 * S],
        [0.34 * S, 0.05 * S], [0.20 * S, 0.03 * S], [0, 0.05 * S]
    ];
    const innerClawPts = [
        [0, -0.025 * S], [0.16 * S, -0.035 * S], [0.29 * S, 0.015 * S],
        [0.24 * S, 0.045 * S], [0.12 * S, 0.03 * S], [0, 0.03 * S]
    ];

    const clawPivots = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const clawPivot = markNamedPart(mountPivotAtLocal(`claw_${side}_pivot`, bodyPivot, [
            sgn * (sFront.rx * 0.78), sFront.cy - 0.02 * S, L.halfL * 0.62
        ], {
            role: 'pincer_arm', order: 'YXZ', axes: ['x', 'y'],
            limitsDeg: { x: [-24, 30], y: [-35, 35] }
        }));
        clawPivots[side] = clawPivot;

        const armOff = makeOffsetGroup(clawPivot, `claw_arm_off_${side}`, { rot: [0.06, sgn * 0.28, 0] });
        const shoulderJoint = makeMesh(`claw_shoulder_${side}`, makeRoundedBox(0.14 * S, 0.13 * S, 0.14 * S, 0.03 * S, 1, 2.3), matTrim);
        armOff.add(shoulderJoint);

        const elbowPos = [sgn * 0.14 * S, -0.02 * S, 0.38 * S];
        makeStrutBetween(`claw_humerus_${side}`, [0, 0, 0], elbowPos, [0.054 * S, 0.046 * S], matChassis, {
            embed: 0.025 * S, radialSeg: 8, parent: armOff
        });
        const humerusArmor = makeMesh(`claw_humerus_armor_${side}`, makeRoundedBox(0.12 * S, 0.095 * S, 0.28 * S, 0.02 * S, 1, 2.3), matCarapace);
        humerusArmor.position.set(elbowPos[0] * 0.5, elbowPos[1] * 0.5 + 0.025 * S, elbowPos[2] * 0.5);
        humerusArmor.rotation.y = sgn * 0.34;
        armOff.add(humerusArmor);

        const elbowPivot = markNamedPart(mountPivotAtLocal(`claw_elbow_${side}_pivot`, armOff, elbowPos, {
            role: 'pincer_elbow', order: 'YXZ', axes: ['x', 'y'],
            limitsDeg: { x: [-35, 25], y: [-30, 30] }
        }));
        const chelaOff = makeOffsetGroup(elbowPivot, `chela_off_${side}`, { rot: [0, -sgn * 0.42, 0] });

        const chelaBody = makeMesh(`chela_housing_${side}`, makeRoundedBox(0.20 * S, 0.15 * S, 0.32 * S, 0.036 * S, 2, 2.3, 0.88), matCarapace);
        chelaBody.position.set(0, 0, 0.16 * S);
        chelaOff.add(chelaBody);

        if (armorTier >= 2) {
            const shieldPlate = makeMesh(`chela_siege_shield_${side}`, makeRoundedBox(0.042 * S, 0.19 * S, 0.34 * S, 0.014 * S, 1, 2.3), matTrim);
            shieldPlate.position.set(sgn * 0.115 * S, 0.01 * S, 0.16 * S);
            chelaOff.add(shieldPlate);
        }

        // Fixed outer crusher blade
        const outerBlade = makeMesh(`chela_outer_blade_${side}`, makeBeveledExtrude(outerClawPts, 0.055 * S, 0.012 * S, { axis: 'x', bevelSegments: 2 }), matSteel);
        outerBlade.position.set(sgn * 0.055 * S, 0, 0.26 * S);
        outerBlade.rotation.y = -sgn * 0.12;
        chelaOff.add(outerBlade);

        // Articulated inner pinching thumb
        const pincerPivot = markNamedPart(mountPivotAtLocal(`pincer_${side}_pivot`, chelaOff, [-sgn * 0.05 * S, 0, 0.26 * S], {
            role: 'pincer_clamp', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: sgn > 0 ? [-28, 12] : [-12, 28] }
        }));
        const innerBlade = makeMesh(`chela_inner_blade_${side}`, makeBeveledExtrude(innerClawPts, 0.046 * S, 0.01 * S, { axis: 'x', bevelSegments: 2 }), matSteel);
        innerBlade.rotation.y = sgn * 0.24;
        pincerPivot.add(innerBlade);
    }

    // ---- 5. Articulated Segmented Siege-Stinger Tail (4 Chained Zeroed Pivots) ----
    const tail1Pivot = markNamedPart(mountPivotAtLocal('tail_1_pivot', bodyPivot, [0, sRear.cy + 0.08 * S, -L.halfL * 0.78], {
        role: 'tail_segment', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-22, 28], y: [-24, 24] }
    }));
    const tail1Off = makeOffsetGroup(tail1Pivot, 'tail_1_off', { rot: [-0.88, 0, 0] });
    const t1Len = 0.44 * L.tailScale;
    makeStrutBetween('tail_1_spine', [0, 0, 0.04 * S], [0, 0, -t1Len], [0.072 * S, 0.062 * S], matChassis, { embed: 0.03 * S, radialSeg: 10, parent: tail1Off });
    const t1Shell = makeMesh('tail_1_carapace', makeRoundedBox(0.24 * S, 0.16 * S, t1Len * 0.84, 0.034 * S, 2, 2.3, 0.88), matCarapace);
    t1Shell.position.set(0, 0.024 * S, -t1Len * 0.48);
    tail1Off.add(t1Shell);

    const tail2Pivot = markNamedPart(mountPivotAtLocal('tail_2_pivot', tail1Off, [0, 0, -t1Len], {
        role: 'tail_segment', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-26, 26], y: [-20, 20] }
    }));
    const tail2Off = makeOffsetGroup(tail2Pivot, 'tail_2_off', { rot: [-0.82, 0, 0] });
    const t2Len = 0.46 * L.tailScale;
    const t2Joint = makeMesh('tail_2_knuckle', makeLatheProfile(kneeDrumProfile, 10), matTrim);
    t2Joint.rotation.z = Math.PI * 0.5;
    t2Joint.scale.set(1.3, 1.8, 1.3);
    tail2Off.add(t2Joint);
    makeStrutBetween('tail_2_spine', [0, 0, 0.02 * S], [0, 0, -t2Len], [0.064 * S, 0.056 * S], matChassis, { embed: 0.03 * S, radialSeg: 10, parent: tail2Off });
    const t2Shell = makeMesh('tail_2_carapace', makeRoundedBox(0.21 * S, 0.15 * S, t2Len * 0.84, 0.03 * S, 2, 2.3, 0.88), matCarapace);
    t2Shell.position.set(0, 0.022 * S, -t2Len * 0.48);
    tail2Off.add(t2Shell);

    const tail3Pivot = markNamedPart(mountPivotAtLocal('tail_3_pivot', tail2Off, [0, 0, -t2Len], {
        role: 'tail_segment', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-28, 28], y: [-18, 18] }
    }));
    const tail3Off = makeOffsetGroup(tail3Pivot, 'tail_3_off', { rot: [-0.78, 0, 0] });
    const t3Len = 0.44 * L.tailScale;
    const t3Joint = makeMesh('tail_3_knuckle', makeLatheProfile(kneeDrumProfile, 10), matTrim);
    t3Joint.rotation.z = Math.PI * 0.5;
    t3Joint.scale.set(1.2, 1.6, 1.2);
    tail3Off.add(t3Joint);
    makeStrutBetween('tail_3_spine', [0, 0, 0.02 * S], [0, 0, -t3Len], [0.056 * S, 0.048 * S], matChassis, { embed: 0.03 * S, radialSeg: 10, parent: tail3Off });
    const t3Shell = makeMesh('tail_3_carapace', makeRoundedBox(0.18 * S, 0.14 * S, t3Len * 0.84, 0.026 * S, 2, 2.3, 0.88), matCarapace);
    t3Shell.position.set(0, 0.02 * S, -t3Len * 0.48);
    tail3Off.add(t3Shell);

    // Stinger Siege-Cannon Telson Head
    const stingerPivot = markNamedPart(mountPivotAtLocal('stinger_pivot', tail3Off, [0, 0, -t3Len], {
        role: 'siege_turret', order: 'XYZ', axes: ['x', 'y'],
        limitsDeg: { x: [-35, 35], y: [-25, 25] }
    }));
    const stingerOff = makeOffsetGroup(stingerPivot, 'stinger_off', { rot: [-0.52, 0, 0] });
    const telsonProfile = [
        [0, 0], [0.082 * S, 0.02 * S], [0.145 * S, 0.12 * S],
        [0.155 * S, 0.24 * S], [0.115 * S, 0.34 * S], [0.058 * S, 0.42 * S], [0, 0.44 * S]
    ];
    const telsonBulb = markNamedPart(makeMesh('stinger_telson_bulb', makeLatheProfile(telsonProfile, 14), matCarapace));
    telsonBulb.rotation.x = -Math.PI * 0.5;
    stingerOff.add(telsonBulb);

    // Energy core pivot inside stinger cannon
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', stingerOff, [0, 0.02 * S, -0.20 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const rCore = 0.068 * S;
    const coreMesh = makeMesh('stinger_plasma_core', makeLatheProfile([
        [0, -0.09 * S], [rCore * 0.72, -0.07 * S], [rCore, 0], [rCore * 0.72, 0.07 * S], [0, 0.09 * S]
    ], 12), matCore);
    coreMesh.rotation.x = Math.PI * 0.5;
    corePivot.add(coreMesh);

    // Tapered siege-lance aculeus barrel
    const stingerBarrelPts = [
        [0, 0, -0.36 * S],
        [0, -0.02 * S, -0.56 * S],
        [0, -0.08 * S, -0.78 * S]
    ];
    const stingerBarrel = markNamedPart(makeMesh('stinger_siege_barrel', makeTaperedTube(
        stingerBarrelPts, [0.058 * S, 0.036 * S, 0.014 * S], 10, 10, { capEnds: true }
    ), matSteel));
    stingerOff.add(stingerBarrel);

    if (armorTier >= 3) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const rail = makeMesh(`stinger_bombard_rail_${side}`, makeRoundedBox(0.044 * S, 0.085 * S, 0.46 * S, 0.012 * S, 1, 2.3), matTrim);
            rail.position.set(sgn * 0.135 * S, 0.02 * S, -0.28 * S);
            stingerOff.add(rail);
            const coil = makeMesh(`stinger_coil_${side}`, makeRoundedBox(0.024 * S, 0.036 * S, 0.24 * S, 0.008 * S, 1, 2.4), matCore);
            coil.position.set(sgn * 0.158 * S, 0.02 * S, -0.26 * S);
            stingerOff.add(coil);
        }
    }

    // ---- 6. Rider Saddle, Asymmetric Expedition Gear & Siege Howdah ----
    if (armorTier >= 1) {
        bodyPivot.add(markNamedPart(makeMesh('scorpion_saddle_pad', makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.24 * S, L.saddleZ + 0.24 * S, {
            thickness: 0.024 * S, clearance: 0.010 * S
        }), matLeather)));

        // Pommel & cantle arches strictly outside |z - saddleZ| <= 0.16 * S
        const pommel = makeMesh('saddle_pommel', makeRoundedBox(sMid.rx * 1.15, 0.095 * S, 0.068 * S, 0.02 * S, 1, 2.4), matTrim);
        pommel.position.set(0, sMid.topY + 0.048 * S, L.saddleZ + 0.21 * S);
        bodyPivot.add(pommel);

        const cantle = makeMesh('saddle_cantle', makeRoundedBox(sMid.rx * 1.24, 0.135 * S, 0.072 * S, 0.022 * S, 1, 2.4), matTrim);
        cantle.position.set(0, sMid.topY + 0.065 * S, L.saddleZ - 0.22 * S);
        cantle.rotation.x = -0.18;
        bodyPivot.add(cantle);

        // Hero Asymmetric Accent #1: Right-flank conformed expedition bedroll
        buildSaddleBedroll('scorpion_bedroll_r', torsoSpec, { cloth: matCanvas, strap: matLeather, buckle: matTrim }, {
            scale: S, zCenter: L.saddleZ - 0.26 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        // Hero Asymmetric Accent #2: Left-flank brass ammo canister & rangefinder mast
        const leftFlank = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.24 * S, Math.PI * 0.36, 0.045 * S);
        const ammoDrum = makeMesh('flank_ammo_drum_l', makeLatheProfile([
            [0, -0.11 * S], [0.068 * S, -0.11 * S], [0.074 * S, -0.08 * S],
            [0.074 * S, 0.08 * S], [0.068 * S, 0.11 * S], [0, 0.11 * S]
        ], 12), matTrim);
        ammoDrum.position.set(...leftFlank.pos);
        ammoDrum.rotation.set(Math.PI * 0.5, 0, 0);
        bodyPivot.add(ammoDrum);

        const antennaBase = torsoSpec.evalSurfaceAt(L.saddleZ - 0.34 * S, Math.PI * 0.24, -0.01 * S);
        makeStrutBetween('comms_antenna_mast_l', antennaBase, [antennaBase[0] + 0.04 * S, antennaBase[1] + 0.38 * S, antennaBase[2] - 0.04 * S], [0.014 * S, 0.007 * S], matSteel, {
            embed: 0.02 * S, radialSeg: 8, parent: bodyPivot
        });
        const antennaTip = makeMesh('comms_beacon_l', makeRoundedBox(0.028 * S, 0.028 * S, 0.028 * S, 0.009 * S, 1, 2.4), matCore);
        antennaTip.position.set(antennaBase[0] + 0.04 * S, antennaBase[1] + 0.39 * S, antennaBase[2] - 0.04 * S);
        bodyPivot.add(antennaTip);
    }

    if (armorTier >= 3) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const guard = makeMesh(`howdah_thigh_shield_${side}`, makeRoundedBox(0.042 * S, 0.20 * S, 0.42 * S, 0.014 * S, 1, 2.3), matCarapace);
            guard.position.set(sgn * (sMid.rx + 0.045 * S), sMid.topY + 0.04 * S, L.saddleZ);
            guard.rotation.z = -sgn * 0.18;
            bodyPivot.add(guard);
        }
    }

    // ---- 7. Mandatory Mount Sockets & Analytical Colliders ----
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.034 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [
            sgn * (sMid.rx + 0.025 * S), sMid.cy + 0.06 * S, L.saddleZ + 0.08 * S
        ], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        const strap = makeMesh(`stirrup_strap_${side}`, makeRoundedBox(0.024 * S, L.stirrupDrop * 0.85, 0.044 * S, 0.008 * S, 1, 2.4), matLeather);
        strap.position.set(0, -L.stirrupDrop * 0.42, 0);
        stPivot.add(strap);
        const iron = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.045 * S, 0.065 * S, 0.105 * S, 0.012 * S, 1, 2.4), matTrim);
        iron.position.set(0, -L.stirrupDrop * 0.90, 0);
        stPivot.add(iron);
        addSocket(`stirrup_${side}`, stPivot, [0, -L.stirrupDrop, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headPivot, [sgn * 0.14 * S, -0.01 * S, L.headLen * 0.56], [0, 0, 0], { accepts: ['reins_anchor'] });
        addSocket(`saddlebag_${side}`, bodyPivot, [sgn * (sMid.rx + 0.04 * S), sMid.cy + 0.06 * S, L.saddleZ - 0.24 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addSocket('head_top', headPivot, [0, 0.13 * S, L.headLen * 0.36], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0, 0.18 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('stinger_muzzle', stingerOff, [0, -0.08 * S, -0.80 * S], [0, Math.PI, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider(torsoMesh, { name: 'col_scorpion_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(t2Shell, { name: 'col_scorpion_tail', type: 'box', parentNode: tail2Off, layer: 'creature' });
    addAutoCollider(clawPivots.l, { name: 'col_scorpion_claw_l', type: 'box', parentNode: clawPivots.l, layer: 'creature' });
    addAutoCollider(clawPivots.r, { name: 'col_scorpion_claw_r', type: 'box', parentNode: clawPivots.r, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(computedLegLen.toFixed(4)),
            frontLegLength: Number(computedLegLen.toFixed(4)),
            rearLegLength: Number(computedLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontLegZ - L.rearLegZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number(L.stirrupDrop.toFixed(4)),
            stridePhaseCount: 4
        }
    });
}