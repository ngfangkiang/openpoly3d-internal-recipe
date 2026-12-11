// Asset: ankylosaurus_club_tail_tank | Pack: dinosaur | OpenPoly3D V1.0 Recipe
// Armored Ankylosaurus Club-Tail Tank — quad-leg osteoderm carapace, cervical collars, cranial horns, and twin-lobed siege club-tail.

export const meta = {
    id: 'ankylosaurus_club_tail_tank',
    name: 'Armored Ankylosaurus Club-Tail Tank',
    pack: 'dinosaur',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets', 'tail_club_smash'],
    sceneTags: ['dinosaur', 'ankylosaurus', 'armored', 'tank', 'club_tail', 'prehistoric', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'basalt_moss', options: ['basalt_moss', 'ochre_canyon', 'obsidian_magma'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 2.35, min: 2.05, max: 2.75, step: 0.05 },
        clubScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.05 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Basalt War-Tank',
            values: { colorway: 'basalt_moss', accentColor: '', bodyLength: 2.35, clubScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Wild Juvenile',
            values: { colorway: 'ochre_canyon', accentColor: '', bodyLength: 2.05, clubScale: 0.78, armorTier: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Siege Juggernaut',
            values: { colorway: 'obsidian_magma', accentColor: '', bodyLength: 2.70, clubScale: 1.30, armorTier: 3, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Magma Vanguard',
            values: { colorway: 'obsidian_magma', accentColor: '#FF9E2C', bodyLength: 2.40, clubScale: 1.10, armorTier: 2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Canyon Spiked Bull',
            values: { colorway: 'ochre_canyon', accentColor: '#00E5FF', bodyLength: 2.50, clubScale: 1.20, armorTier: 1, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['triceratops_horned_charger', 'stegosaurus_plated_grazer', 'prehistoric_fern_cluster', 'volcanic_basalt_outcrop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeSmoothBlob, makeCurvedPatch,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        createCreatureTorsoSpec, blendSeamNormals, evalCreatureHeadPoint,
        makeCreatureHeadLoft, makeConformedHeadArmor, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeConformedSaddlePad, buildSaddleBedroll,
        makeSkinnedLimb, makeConformedLimbCuff, makeSculptedPawOrHoof,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['basalt_moss', 'ochre_canyon', 'obsidian_magma'], 'basalt_moss');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 2.05, 2.75, 2.35);
    const clubScale = clamp(options.clubScale, 0.75, 1.35, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, clubScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        basalt_moss: {
            hide: '#4E5B4A', belly: '#B8AD8F', scute: '#686D62', horn: '#D8CEB4',
            leather: '#5A3A22', iron: '#3A414A', brass: '#D4A24C', cloth: '#8B3A3A',
            iris: '#E69F24', glow: '#00E5FF'
        },
        ochre_canyon: {
            hide: '#8C5A3C', belly: '#DEC69C', scute: '#6E4A36', horn: '#E6DBC2',
            leather: '#4E311E', iron: '#434850', brass: '#C9963E', cloth: '#2F6F6D',
            iris: '#D97B1E', glow: '#00E5FF'
        },
        obsidian_magma: {
            hide: '#2D3038', belly: '#69625C', scute: '#3F434D', horn: '#B8ABA0',
            leather: '#38261E', iron: '#2A2F36', brass: '#C98A3A', cloth: '#9E3228',
            iris: '#FF6A1A', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.basalt_moss;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.64 * S,
        chestRy: 0.44 * S,
        hipY: 0.78 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.30 * S,
        saddleZ: 0.04 * S,
        neckH: 0.14 * S,
        neckFwd: 0.36 * S,
        headLen: 0.58 * S,
        tailLen: 1.48 * S,
        clubScale,
        armorTier
    });

    const matHide = makeMat('mat_ankylo_hide', 'organic_skin', {
        color: pal.hide, roughness: 0.64, metalness: 0.03, microKind: 'scales'
    });
    const matBelly = makeMat('mat_ankylo_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.54, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matScute = makeMat('mat_ankylo_scute', 'stone_mineral', {
        color: pal.scute, roughness: 0.86, metalness: 0.02, microKind: 'horn_bone'
    });
    const matHorn = makeMat('mat_ankylo_horn', 'secondary_trim', {
        color: pal.horn, roughness: 0.50, metalness: 0.04, microKind: 'horn_bone'
    });
    const matLeather = makeMat('mat_ankylo_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matIron = makeMat('mat_ankylo_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_ankylo_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCloth = makeMat('mat_ankylo_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_ankylo_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matWarCrest = makeCanvasDecal('mat_ankylo_war_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.brass;
        ctx.strokeStyle = pal.iron;
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.1);
        ctx.lineTo(w * 0.86, h * 0.42);
        ctx.lineTo(w * 0.72, h * 0.88);
        ctx.lineTo(w * 0.28, h * 0.88);
        ctx.lineTo(w * 0.14, h * 0.42);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = pal.cloth;
        ctx.lineWidth = w * 0.07;
        ctx.beginPath();
        ctx.moveTo(w * 0.26, h * 0.26);
        ctx.lineTo(w * 0.74, h * 0.74);
        ctx.moveTo(w * 0.72, h * 0.28);
        ctx.lineTo(w * 0.30, h * 0.72);
        ctx.stroke();
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.basalt_moss;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ankylo_hide) matByName.mat_ankylo_hide.color.set(p.hide);
        if (matByName.mat_ankylo_belly) matByName.mat_ankylo_belly.color.set(p.belly);
        if (matByName.mat_ankylo_scute) matByName.mat_ankylo_scute.color.set(p.scute);
        if (matByName.mat_ankylo_horn) matByName.mat_ankylo_horn.color.set(p.horn);
        if (matByName.mat_ankylo_leather) matByName.mat_ankylo_leather.color.set(p.leather);
        if (matByName.mat_ankylo_iron) matByName.mat_ankylo_iron.color.set(p.iron);
        if (matByName.mat_ankylo_brass) matByName.mat_ankylo_brass.color.set(p.brass);
        if (matByName.mat_ankylo_cloth) matByName.mat_ankylo_cloth.color.set(p.cloth);
        if (matByName.mat_ankylo_glow) {
            matByName.mat_ankylo_glow.color.set(g);
            setDayEmissive(matByName.mat_ankylo_glow, g, 0.18);
            setNightEmissive(matByName.mat_ankylo_glow, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-14, 14], y: [-28, 28], z: [-12, 12] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 1.08, 0.88, 0.08 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.06,
        sternalKeel: 0.05,
        bellyFlat: 0.22,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.06, flankTuck: 0.03, haunchFlare: 0.16 }
    });
    const torsoMesh = markNamedPart(makeMesh('ankylo_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matHide));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Ventral belly scutes (3-zone countershading) strictly inside [-0.72 * halfL, +0.72 * halfL]
    for (let i = 0; i < 4; i++) {
        const zBand = (-0.54 + i * 0.36) * L.halfL;
        const sl = torsoSpec.evalAtZ(zBand);
        const patchW = sl.rx * 1.15;
        const patchH = L.len * 0.16;
        const patchGeo = makeCurvedPatch(patchW, patchH, 0.022 * S, 0.9 / Math.max(0.3, sl.rx), 0.15, { segX: 6, segY: 3, oval: 0.35 });
        const patch = makeMesh(`ankylo_belly_scute_${i}`, patchGeo, matBelly);
        patch.position.set(0, sl.botY + 0.014 * S, zBand);
        patch.rotation.set(Math.PI * 0.5, 0, 0);
        bodyPivot.add(patch);
        patchGeo.dispose();
    }

    // Static muscular scapula & haunch mounds with seamless normal blending
    bodyPivot.updateMatrixWorld(true);
    for (const [tag, zAnchor, sl, rxM, ryM, rzM] of [
        ['scapula', L.frontZ, sFront, 0.24 * S, 0.26 * S, 0.28 * S],
        ['haunch', L.rearZ, sRear, 0.26 * S, 0.28 * S, 0.32 * S]
    ]) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const blobGeo = makeSmoothBlob(1.0, { wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.2, scaleX: rxM, scaleY: ryM, scaleZ: rzM });
            const mound = makeMesh(`ankylo_${tag}_${side}`, blobGeo, matHide);
            mound.position.set(sgn * (sl.rx * 0.70), sl.cy - sl.ry * 0.10, zAnchor);
            bodyPivot.add(mound);
            mound.updateMatrixWorld(true);
            blendSeamNormals(mound, mound.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.16 * S);
            blobGeo.dispose();
        }
    }

    // Helper for faceted osteoderm dorsal scute
    const makeOsteodermGeo = (w, h, d) => {
        const raw = makeRoundedBox(w, h, d, Math.min(w, h, d) * 0.28, { segments: 1, smoothness: 2.2, taper: 0.52, taperAnchor: 'bottom' });
        const fac = makeFaceted(raw, true);
        return bakeConvexEdgeHighlight(fac, 0.14, 0.22);
    };

    // Helper for conical lateral flank spike (watertight lathe)
    const makeSpikeGeo = (rBase, len, tipR = 0.006 * S) => {
        const raw = makeLatheProfile([
            [0, 0],
            [rBase, 0.02 * len],
            [rBase * 0.86, 0.28 * len],
            [rBase * 0.46, 0.68 * len],
            [tipR, 0.96 * len],
            [0, len]
        ], 8);
        const fac = makeFaceted(raw, true);
        return bakeConvexEdgeHighlight(fac, 0.12, 0.25);
    };

    // Dorsal Osteoderm Carapace Rows (respecting rider seat clearance |z - L.saddleZ| <= 0.18 * S)
    const dorsalZList = [-0.72, -0.46, -0.22, 0.30, 0.56];
    const outerRows = armorTier >= 1 ? [0.46, 0.92] : [0.48];
    const baseScuteGeo = makeOsteodermGeo(0.19 * S, 0.095 * S, 0.22 * S);
    const outerScuteGeo = makeOsteodermGeo(0.16 * S, 0.085 * S, 0.20 * S);
    for (let zi = 0; zi < dorsalZList.length; zi++) {
        const zPos = dorsalZList[zi] * L.halfL;
        for (let ri = 0; ri < outerRows.length; ri++) {
            const angAbs = outerRows[ri];
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const ang = sgn * angAbs;
                const frame = torsoSpec.evalSurfaceFrameAt(zPos, ang, -0.014 * S);
                const scute = makeMesh(`ankylo_scute_${zi}_${ri}_${side}`, ri === 0 ? baseScuteGeo : outerScuteGeo, matScute);
                scute.position.set(...frame.pos);
                scute.rotation.set(
                    frame.rotLongitudinal[0] + (rand() - 0.5) * 0.06,
                    frame.rotLongitudinal[1],
                    frame.rotLongitudinal[2] + (rand() - 0.5) * 0.06
                );
                const sc = 0.88 + (zi === 1 || zi === 3 ? 0.16 : 0.04) - ri * 0.08;
                scute.scale.set(sc, sc, sc);
                bodyPivot.add(scute);
            }
        }
    }
    baseScuteGeo.dispose();
    outerScuteGeo.dispose();

    // Heavy Lateral Flank Spikes (armorTier >= 1) + Hero Asymmetric Broken Right-Front Spike
    if (armorTier >= 1) {
        const spikeZList = [-0.64, -0.34, -0.02, 0.30, 0.58];
        const spikeGeoFull = makeSpikeGeo(0.068 * S, 0.26 * S);
        const spikeGeoChipped = makeSpikeGeo(0.068 * S, 0.15 * S, 0.032 * S);
        for (let i = 0; i < spikeZList.length; i++) {
            const zPos = spikeZList[i] * L.halfL;
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const isChipped = (side === 'r' && i === 4);
                const frame = torsoSpec.evalSurfaceFrameAt(zPos, sgn * 1.26, -0.024 * S);
                const spike = makeMesh(`ankylo_flank_spike_${i}_${side}`, isChipped ? spikeGeoChipped : spikeGeoFull, matHorn);
                spike.position.set(...frame.pos);
                spike.rotation.set(0, sgn * -0.26, sgn * (-Math.PI * 0.5 + 0.18));
                const sz = 0.82 + (i === 1 || i === 2 ? 0.24 : 0.0);
                spike.scale.set(sz, sz, sz);
                bodyPivot.add(spike);
            }
        }
        spikeGeoFull.dispose();
        spikeGeoChipped.dispose();
    }

    // Hero Asymmetric Battle-Scarred Iron Shoulder Patch + War Crest Decal (Left Front Carapace)
    if (armorTier >= 2) {
        const patchFrame = torsoSpec.evalSurfaceFrameAt(L.halfL * 0.44, 0.74, 0.016 * S);
        const patchPlateGeo = makeRoundedBox(0.30 * S, 0.032 * S, 0.34 * S, 0.012 * S, 2, 2.3);
        const patchPlate = markNamedPart(makeMesh('ankylo_hero_shoulder_plate_l', patchPlateGeo, matIron));
        patchPlate.position.set(...patchFrame.pos);
        patchPlate.rotation.set(...patchFrame.rotLongitudinal);
        bodyPivot.add(patchPlate);
        patchPlateGeo.dispose();

        const rivetGeo = makeRoundedBox(0.026 * S, 0.022 * S, 0.026 * S, 0.008 * S, 1, 2.2);
        for (const [rx, rz] of [[-0.10, -0.12], [0.10, -0.12], [-0.10, 0.12], [0.10, 0.12]]) {
            const rv = makeMesh(`ankylo_patch_rivet_${rx > 0 ? 'p' : 'n'}_${rz > 0 ? 'f' : 'r'}`, rivetGeo, matBrass);
            rv.position.set(rx * S, 0.016 * S, rz * S);
            patchPlate.add(rv);
        }
        rivetGeo.dispose();
        mountSurfaceDecal('ankylo_war_crest_decal', patchPlate, matWarCrest, [0.18 * S, 0.18 * S], {
            face: '+y', surfaceOffset: 0.005, conformToSurface: 'auto', parent: patchPlate
        });
    }

    // War-Saddle, Roll-Bar Cantle & Asymmetric Expedition Gear (armorTier >= 2)
    if (armorTier >= 2) {
        const saddlePadGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.28 * S, L.saddleZ + 0.28 * S, {
            thickness: 0.028 * S, clearance: 0.012 * S, spanAngleDeg: 72
        });
        bodyPivot.add(markNamedPart(makeMesh('ankylo_war_saddle', saddlePadGeo, matLeather)));
        saddlePadGeo.dispose();

        // Reinforced front pommel & rear cantle arch (outside seat clearance zone)
        const pommelPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.24 * S, 0, 0.028 * S);
        const cantlePt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.25 * S, 0, 0.032 * S);
        const pommelGeo = makeRoundedBox(0.42 * S, 0.10 * S, 0.08 * S, 0.024 * S, 2, 2.4);
        const pommel = makeMesh('ankylo_saddle_pommel', pommelGeo, matIron);
        pommel.position.set(pommelPt[0], pommelPt[1] + 0.035 * S, pommelPt[2]);
        bodyPivot.add(pommel);
        pommelGeo.dispose();

        const cantleGeo = makeRoundedBox(0.52 * S, 0.15 * S, 0.09 * S, 0.026 * S, 2, 2.4);
        const cantle = makeMesh('ankylo_saddle_cantle', cantleGeo, matIron);
        cantle.position.set(cantlePt[0], cantlePt[1] + 0.055 * S, cantlePt[2]);
        bodyPivot.add(cantle);
        cantleGeo.dispose();

        // Right-side conformed bedroll (asymmetric accent #1)
        buildSaddleBedroll('ankylo_bedroll_r', torsoSpec, { cloth: matCloth, strap: matLeather, buckle: matBrass }, {
            scale: S, zCenter: L.saddleZ - 0.38 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        // Left-side riveted bronze supply satchel (asymmetric accent #2)
        const bagFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.36 * S, 0.86, 0.045 * S);
        const bagGeo = makeRoundedBox(0.24 * S, 0.14 * S, 0.28 * S, 0.028 * S, 2, 2.3);
        const bagMesh = markNamedPart(makeMesh('ankylo_supply_satchel_l', bagGeo, matLeather));
        bagMesh.position.set(...bagFrame.pos);
        bagMesh.rotation.set(...bagFrame.rotLongitudinal);
        bodyPivot.add(bagMesh);
        bagGeo.dispose();

        const claspGeo = makeRoundedBox(0.06 * S, 0.05 * S, 0.04 * S, 0.01 * S, 1, 2.2);
        const clasp = makeMesh('ankylo_satchel_clasp_l', claspGeo, matBrass);
        clasp.position.set(0, 0.058 * S, 0);
        bagMesh.add(clasp);
        claspGeo.dispose();
    }

    // Tier 3 Siege-Tank Heavy Iron Flank Barding & Rear Lantern Beacons
    if (armorTier >= 3) {
        const skirtGeo = makeRoundedBox(0.36 * S, 0.036 * S, 0.56 * S, 0.014 * S, 2, 2.2);
        const beaconBodyGeo = makeRoundedBox(0.09 * S, 0.11 * S, 0.09 * S, 0.018 * S, 2, 2.3);
        const beaconCoreGeo = makeRoundedBox(0.055 * S, 0.065 * S, 0.055 * S, 0.012 * S, 1, 2.2);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const skFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.02 * S, sgn * 1.04, 0.020 * S);
            const skirt = markNamedPart(makeMesh(`ankylo_siege_barding_${side}`, skirtGeo, matIron));
            skirt.position.set(...skFrame.pos);
            skirt.rotation.set(...skFrame.rotLongitudinal);
            bodyPivot.add(skirt);

            const bFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.28 * S, sgn * 0.42, 0.05 * S);
            const beacon = makeMesh(`ankylo_cantle_beacon_${side}`, beaconBodyGeo, matBrass);
            beacon.position.set(bFrame.pos[0], bFrame.pos[1] + 0.06 * S, bFrame.pos[2]);
            bodyPivot.add(beacon);

            const core = makeMesh(`ankylo_beacon_core_${side}`, beaconCoreGeo, matGlow);
            core.position.set(0, 0.01 * S, 0);
            beacon.add(core);
        }
        skirtGeo.dispose();
        beaconBodyGeo.dispose();
        beaconCoreGeo.dispose();
    }

    // Neck, Cervical Osteoderm Half-Rings & Armored Skull
    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: 0.36 * S,
        craniumH: 0.25 * S,
        snoutW: 0.24 * S,
        snoutH: 0.16 * S,
        snoutDrop: 0.045 * S,
        browRidge: 0.045 * S,
        cheekboneFlare: 0.05 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matHide, {
        scale: S,
        name: 'ankylo_neck',
        zNeck: L.halfL * 0.80,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: L.chestRy * 0.56,
        rMid: L.chestRy * 0.48,
        rTip: L.chestRy * 0.42,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3,
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-15, 15] }
    });

    // Cervical dorsal half-ring plates via evalNeckAt + ventral throat scutes via evalNeckSurfaceAt
    const collarPlateGeo = makeOsteodermGeo(0.24 * S, 0.075 * S, 0.12 * S);
    const throatScuteGeo = makeRoundedBox(0.18 * S, 0.032 * S, 0.11 * S, 0.01 * S, 1, 2.3);
    for (const [ci, uVal] of [0.28, 0.62].entries()) {
        const dInfo = neckRes.evalNeckAt(uVal, 0.008 * S);
        const collar = makeMesh(`ankylo_cervical_collar_${ci}`, collarPlateGeo, matScute);
        collar.position.set(...dInfo.localPos);
        dInfo.bone.add(collar);

        const vInfo = neckRes.evalNeckSurfaceAt(uVal, Math.PI, -0.006 * S);
        const throat = makeMesh(`ankylo_throat_scute_${ci}`, throatScuteGeo, matBelly);
        throat.position.set(...vInfo.localPos);
        throat.rotation.set(vInfo.rotX, 0, 0);
        vInfo.bone.add(throat);
    }
    collarPlateGeo.dispose();
    throatScuteGeo.dispose();

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 28], y: [-40, 40], z: [-18, 18] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.14, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('ankylo_head', makeCreatureHeadLoft(headSpec), matHide));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(
        headSpec, headMesh, headPivot,
        { skin: matHide, primary: matHide, trim: matScute, horn: matHorn, nostril: matLeather },
        { faceHost: headOffset, archetypeRole: 'draconic', irisColor: pal.iris, pupilShape: 'slit', hasArticulatedJaw: true, jawOpenRatio: 0.06, fangPairs: 0 }
    );

    // Conformed Cranial Armor Plate + Brow Rune Core (proud of armor)
    const helmClear = 0.014 * S;
    const helmThick = 0.022 * S;
    const helmCrest = 0.018 * S;
    const headArmorGeo = makeConformedHeadArmor(headSpec, {
        tStart: 0.14, tEnd: 0.86, spanAngleDeg: 74,
        clearance: helmClear, thickness: helmThick, crestHeight: helmCrest
    });
    headOffset.add(markNamedPart(makeMesh('ankylo_cranial_armor', headArmorGeo, armorTier >= 2 ? matIron : matScute)));
    headArmorGeo.dispose();

    const browPt = evalCreatureHeadPoint(headSpec, 0.34, 0, helmClear + helmThick + helmCrest + 0.006 * S);
    const browGemGeo = makeRoundedBox(0.056 * S, 0.032 * S, 0.068 * S, 0.01 * S, 1, 2.3);
    const browGem = makeMesh('ankylo_brow_rune', browGemGeo, matGlow);
    browGem.position.set(...browPt);
    headOffset.add(browGem);
    browGemGeo.dispose();

    // Iconic 4 Cranial Horns (2 upper squamosal + 2 lower cheek horns; right upper slightly chipped)
    const upperHornGeo = makeSpikeGeo(0.048 * S, 0.20 * S);
    const upperHornChippedGeo = makeSpikeGeo(0.048 * S, 0.13 * S, 0.022 * S);
    const cheekHornGeo = makeSpikeGeo(0.040 * S, 0.14 * S);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const uPt = evalCreatureHeadPoint(headSpec, 0.16, sgn * 48, -0.016 * S);
        const uHorn = makeMesh(`ankylo_squamosal_horn_${side}`, side === 'r' ? upperHornChippedGeo : upperHornGeo, matHorn);
        uHorn.position.set(...uPt);
        uHorn.rotation.set(-0.55, sgn * -0.45, sgn * (-Math.PI * 0.5 + 0.42));
        headOffset.add(uHorn);

        const cPt = evalCreatureHeadPoint(headSpec, 0.24, sgn * 108, -0.016 * S);
        const cHorn = makeMesh(`ankylo_cheek_horn_${side}`, cheekHornGeo, matHorn);
        cHorn.position.set(...cPt);
        cHorn.rotation.set(-0.28, sgn * -0.35, sgn * (-Math.PI * 0.5 - 0.14));
        headOffset.add(cHorn);
    }
    upperHornGeo.dispose();
    upperHornChippedGeo.dispose();
    cheekHornGeo.dispose();

    // 4 Sturdy Pillar-Like Quadruped Legs (Strict +X Sign Law + Per-Pair Ground Solve)
    const deg = Math.PI / 180;
    let frontLegLenMetric = 0;
    let rearLegLenMetric = 0;
    for (const [prefix, isFront, zPos, sl] of [['f', true, L.frontZ, sFront], ['r', false, L.rearZ, sRear]]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 36;
        const ankleX = isFront ? 4 : -18;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.44 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.20;
        const originY = sl.cy - sl.ry * 0.24;
        const footClearY = 0.065 * S;
        const totalDrop = (L.hipY + originY - footClearY) / Math.max(0.6, cosSum);
        if (isFront) frontLegLenMetric = totalDrop;
        else rearLegLenMetric = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matHide, {
                digitigrade: true,
                upperLen: totalDrop * 0.44,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.20,
                rTop: (isFront ? 0.145 : 0.16) * S,
                rJoint: (isFront ? 0.105 : 0.115) * S,
                rEnd: 0.092 * S,
                chubbyFlare: 0.22,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sl.rx * 0.72), originY, zPos],
                restAngleXDeg: restX,
                lowerBendXDeg: lowerX,
                ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

            const foot = makeSculptedPawOrHoof(`foot_${prefix}${side}`, 'dino_three_toe', {
                primary: matHide, claw: matHorn, pad: matBelly
            }, { scale: S * 1.15 });
            foot.position.set(...leg.footLocalPos);
            foot.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(foot);

            if (armorTier >= 3) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.10, yEndFrac: 0.88,
                    clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S
                });
                const greave = makeMesh(`ankylo_greave_${prefix}${side}`, greaveGeo, matIron);
                greave.position.set(0, 0, 0);
                leg.lowerAttachFrame.add(greave);
                greaveGeo.dispose();
            }
        }
    }

    // Iconic Stiffened Club-Tail (3-Bone Skinned Chain + Massive Twin-Lobed Siege Club)
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matHide, {
        scale: S,
        style: 'terrestrial',
        name: 'ankylo_tail',
        zAttach: -L.halfL * 0.78,
        length: L.tailLen,
        droopY: -0.04 * S,
        rBase: L.chestRy * 0.44,
        rMid: L.chestRy * 0.22,
        rTip: L.chestRy * 0.14,
        boneCount: 3,
        bonePrefix: 'tail',
        limitsDeg: { x: [-15, 20], y: [-55, 55] }
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_club_swing', kind: 'skinned_bone', order: 'XYZ',
            axes: ['x', 'y'], limitsDeg: { x: [-15, 20], y: [-55, 55] }
        });
    }

    // Dorsal tail osteoderm plates on proximal/mid tail bones
    const tailScuteGeo = makeOsteodermGeo(0.11 * S, 0.055 * S, 0.16 * S);
    for (let bi = 0; bi < Math.min(2, tailRes.bones.length); bi++) {
        const tb = tailRes.bones[bi];
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const ts = makeMesh(`ankylo_tail_scute_${bi}_${side}`, tailScuteGeo, matScute);
            ts.position.set(sgn * (0.08 - bi * 0.025) * S, (0.09 - bi * 0.025) * S, -0.18 * S);
            ts.rotation.set(0, 0, sgn * -0.45);
            tb.add(ts);
        }
    }
    tailScuteGeo.dispose();

    // Massive Twin-Lobed Bony Tail Club mounted at [0, 0, 0] on tailRes.tipBone
    const rClub = 0.22 * S * L.clubScale;
    const clubCoreGeo = makeFaceted(makeSmoothBlob(rClub * 0.72, {
        wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.5, scaleX: 1.05, scaleY: 0.78, scaleZ: 1.35
    }), true);
    bakeConvexEdgeHighlight(clubCoreGeo, 0.14, 0.22);
    const clubCore = markNamedPart(makeMesh('ankylo_tail_club_core', clubCoreGeo, matScute));
    clubCore.position.set(0, 0, -rClub * 0.78);
    tailRes.tipBone.add(clubCore);
    clubCoreGeo.dispose();

    const lobeGeo = makeFaceted(makeSmoothBlob(rClub, {
        wSeg: 10, hSeg: 8, amp: 0.07, freq: 2.8, scaleX: 0.88, scaleY: 0.68, scaleZ: 1.24
    }), true);
    bakeConvexEdgeHighlight(lobeGeo, 0.15, 0.20);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const lobe = markNamedPart(makeMesh(`ankylo_tail_club_lobe_${side}`, lobeGeo, matScute));
        lobe.position.set(sgn * rClub * 0.62, 0.01 * S, -rClub * 0.82);
        lobe.rotation.set(0, sgn * 0.14, sgn * -0.08);
        tailRes.tipBone.add(lobe);
    }
    lobeGeo.dispose();

    const tipBossGeo = makeFaceted(makeSmoothBlob(rClub * 0.56, {
        wSeg: 8, hSeg: 6, amp: 0.05, freq: 2.4, scaleX: 1.18, scaleY: 0.72, scaleZ: 0.92
    }), true);
    const tipBoss = makeMesh('ankylo_tail_club_boss', tipBossGeo, matHorn);
    tipBoss.position.set(0, 0, -rClub * 1.78);
    tailRes.tipBone.add(tipBoss);
    tipBossGeo.dispose();

    // Reinforced Iron Bands & Glow Core on Club (armorTier >= 2) + Siege Spikes (armorTier >= 3)
    if (armorTier >= 2) {
        const bandGeo = makeRoundedBox(rClub * 2.48, rClub * 1.15, rClub * 0.42, 0.018 * S, 2, 2.3);
        const band = markNamedPart(makeMesh('ankylo_club_iron_band', bandGeo, matIron));
        band.position.set(0, 0.01 * S, -rClub * 0.80);
        tailRes.tipBone.add(band);
        bandGeo.dispose();

        const clubRuneGeo = makeRoundedBox(rClub * 0.52, 0.032 * S, rClub * 0.52, 0.01 * S, 1, 2.2);
        const clubRune = makeMesh('ankylo_club_rune_core', clubRuneGeo, matGlow);
        clubRune.position.set(0, rClub * 0.59, -rClub * 0.80);
        tailRes.tipBone.add(clubRune);
        clubRuneGeo.dispose();
    }
    if (armorTier >= 3) {
        const studGeo = makeSpikeGeo(0.038 * S * L.clubScale, 0.14 * S * L.clubScale);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            for (const [si, zOff] of [-0.52, -1.16].entries()) {
                const stud = makeMesh(`ankylo_club_stud_${side}_${si}`, studGeo, matBrass);
                stud.position.set(sgn * rClub * 1.32, 0.01 * S, rClub * zOff);
                stud.rotation.set(0, 0, sgn * -Math.PI * 0.5);
                tailRes.tipBone.add(stud);
            }
        }
        studGeo.dispose();
    }

    // Standard Mount & Role Sockets
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, armorTier >= 2 ? 0.044 * S : 0.024 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.03 * S), sMid.cy + 0.04 * S, L.saddleZ + 0.08 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        if (armorTier >= 2) {
            const strapGeo = makeRoundedBox(0.028 * S, 0.30 * S, 0.056 * S, 0.008 * S, 1, 2.4);
            const strap = makeMesh(`ankylo_stirrup_strap_${side}`, strapGeo, matLeather);
            strap.position.set(0, -0.15 * S, 0);
            stPivot.add(strap);
            strapGeo.dispose();

            const ironGeo = makeRoundedBox(0.042 * S, 0.09 * S, 0.11 * S, 0.012 * S, 1, 2.4);
            const iron = makeMesh(`ankylo_stirrup_iron_${side}`, ironGeo, matBrass);
            iron.position.set(0, -0.31 * S, 0);
            stPivot.add(iron);
            ironGeo.dispose();
        }
        addSocket(`stirrup_${side}`, stPivot, [0, -0.32 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.12 * S, -0.02 * S, L.headLen * 0.62], [0, 0, 0], { accepts: ['reins_anchor'] });
    }

    addSocket('head_top', headOffset, [0, 0.16 * S, L.headLen * 0.24], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthHost = (faceRes && faceRes.jawHost) ? faceRes.jawHost : headOffset;
    const mouthPos = (faceRes && faceRes.jawMouthAnchorLocal) ? faceRes.jawMouthAnchorLocal : [0, -0.06 * S, L.headLen * 0.80];
    addSocket('mouth_fx', mouthHost, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('tail_club_fx', tailRes.tipBone, [0, 0, -rClub * 1.95], [0, Math.PI, 0], { accepts: ['vfx_impact'] });

    // Analytical Physics Colliders (3 primitives, layer: 'creature')
    addAutoCollider(torsoMesh, { name: 'col_ankylo_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_ankylo_head', type: 'box', parentNode: headPivot, layer: 'creature' });
    addAutoCollider(clubCore, { name: 'col_ankylo_club', type: 'sphere', parentNode: tailRes.tipBone, layer: 'creature', pad: 0.08 * S });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontLegLenMetric + rearLegLenMetric) * 0.5).toFixed(4)),
            frontLegLength: Number(frontLegLenMetric.toFixed(4)),
            rearLegLength: Number(rearLegLenMetric.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.32 * S).toFixed(4)),
            tailLength: Number((L.tailLen + rClub * 2.0).toFixed(4))
        }
    });
}