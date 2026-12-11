// Asset: kaiju_behemoth | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Quadruped Category-IV Kaiju Behemoth with bio-crystal dorsal fins, articulated draconic jaw,
// digitigrade musculature, battle-scarred asymmetric brow horn & modular containment armor tiers.

export const meta = {
    id: 'kaiju_behemoth',
    name: 'Kaiju Behemoth Monster',
    pack: 'mecha_kaiju',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.85,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['boss_creature', 'equippable_sockets'],
    sceneTags: ['kaiju', 'monster', 'titan', 'behemoth', 'mecha_kaiju', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'abyssal_cobalt',
            options: ['abyssal_cobalt', 'volcanic_obsidian', 'toxic_emerald']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 2.55, min: 2.20, max: 2.95, step: 0.15 },
        spineScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.7, max: 1.35, step: 0.1 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Abyssal Titan',
            values: { colorway: 'abyssal_cobalt', accentColor: '', bodyLength: 2.55, spineScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Feral Juvenile',
            values: { colorway: 'toxic_emerald', accentColor: '', bodyLength: 2.20, spineScale: 0.7, armorTier: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Apex Containment Kaiju',
            values: { colorway: 'volcanic_obsidian', accentColor: '', bodyLength: 2.95, spineScale: 1.35, armorTier: 3, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Reactor Surge',
            values: { colorway: 'abyssal_cobalt', accentColor: '#00E5FF', bodyLength: 2.65, spineScale: 1.15, armorTier: 2, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Magma Stalker',
            values: { colorway: 'volcanic_obsidian', accentColor: '#FF9E2C', bodyLength: 2.40, spineScale: 1.25, armorTier: 1, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['heavy_jaeger_mech', 'orbital_railgun_turret', 'ruined_city_overpass', 'plasma_breath_vfx'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, blendSeamNormals, evalCreatureHeadPoint,
        makeCreatureHeadLoft, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedLimbCuff, makeSkinnedLimb, makeSculptedPawOrHoof,
        makeRoundedBox, makeBeveledExtrude, makeSmoothBlob, makeCurvedPatch, makeTaperedTube,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_cobalt', 'volcanic_obsidian', 'toxic_emerald'], 'abyssal_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 2.20, 2.95, 2.55);
    const spineScale = clamp(options.spineScale, 0.7, 1.35, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, spineScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        abyssal_cobalt: {
            hide: '#2C3A4E',
            belly: '#7A8C9E',
            darkScale: '#1B2432',
            bone: '#D8CEBA',
            gum: '#6E323C',
            steel: '#5A6472',
            brass: '#D4A24C',
            plasma: '#00E5FF'
        },
        volcanic_obsidian: {
            hide: '#2A262B',
            belly: '#6C564C',
            darkScale: '#19161A',
            bone: '#CBBCA6',
            gum: '#782A2A',
            steel: '#494E56',
            brass: '#C98A3A',
            plasma: '#FF6B2B'
        },
        toxic_emerald: {
            hide: '#2B4439',
            belly: '#8EA388',
            darkScale: '#1A2B24',
            bone: '#D9D2B8',
            gum: '#6A2F44',
            steel: '#525E5C',
            brass: '#CCA449',
            plasma: '#4DFF88'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_cobalt;
    const plasmaHex = resolveHex(accentColor, pal.plasma);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.56 * S,
        chestRy: 0.62 * S,
        hipY: 1.28 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: 0.02 * S,
        headLen: 0.86 * S,
        neckH: 0.66 * S,
        neckFwd: 0.52 * S,
        tailLen: bodyLength * 0.88 * S,
        spineScale,
        armorTier
    });

    const matHide = makeMat('mat_kaiju_hide', 'organic_skin', {
        color: pal.hide, roughness: 0.52, metalness: 0.04, microKind: 'scales', weathering: 'subtle'
    });
    const matBelly = makeMat('mat_kaiju_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.64, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matDarkScale = makeMat('mat_kaiju_dark_scale', 'secondary_trim', {
        color: pal.darkScale, roughness: 0.72, metalness: 0.05, microKind: 'scales'
    });
    const matBone = makeMat('mat_kaiju_bone', 'stone_mineral', {
        color: pal.bone, roughness: 0.84, metalness: 0.02, microKind: 'horn_bone'
    });
    const matGum = makeMat('mat_kaiju_gum', 'organic_skin', {
        color: pal.gum, roughness: 0.44, metalness: 0.02
    });
    const matSteel = makeMat('mat_kaiju_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_kaiju_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlasma = makeMat('mat_kaiju_plasma', 'emissive_core', {
        color: plasmaHex,
        roughness: 0.14,
        metalness: 0.12,
        emissive: plasmaHex,
        emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: plasmaHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: plasmaHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const hazardDecalMat = makeCanvasDecal('mat_kaiju_hazard_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B3038';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E5A93B';
        const stripeW = w * 0.14;
        for (let i = -2; i < 10; i++) {
            ctx.beginPath();
            ctx.moveTo(i * stripeW * 2, 0);
            ctx.lineTo(i * stripeW * 2 + stripeW, 0);
            ctx.lineTo(i * stripeW * 2 + stripeW - h * 0.28, h * 0.24);
            ctx.lineTo(i * stripeW * 2 - h * 0.28, h * 0.24);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F2F4F8';
        ctx.font = `bold ${Math.round(h * 0.34)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('K-04', w * 0.5, h * 0.62, w * 0.82);
        ctx.strokeStyle = '#E5A93B';
        ctx.lineWidth = Math.max(4, h * 0.04);
        ctx.strokeRect(w * 0.04, h * 0.04, w * 0.92, h * 0.92);
    }, { width: 256, height: 192, roughness: 0.48, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_cobalt;
        const glow = rHex(applied.accentColor, p.plasma);
        if (matByName.mat_kaiju_hide) matByName.mat_kaiju_hide.color.set(p.hide);
        if (matByName.mat_kaiju_belly) matByName.mat_kaiju_belly.color.set(p.belly);
        if (matByName.mat_kaiju_dark_scale) matByName.mat_kaiju_dark_scale.color.set(p.darkScale);
        if (matByName.mat_kaiju_bone) matByName.mat_kaiju_bone.color.set(p.bone);
        if (matByName.mat_kaiju_steel) matByName.mat_kaiju_steel.color.set(p.steel);
        if (matByName.mat_kaiju_brass) matByName.mat_kaiju_brass.color.set(p.brass);
        if (matByName.mat_kaiju_plasma) {
            matByName.mat_kaiju_plasma.color.set(glow);
            setDayEmissive(matByName.mat_kaiju_plasma, glow, 0.35);
            setNightEmissive(matByName.mat_kaiju_plasma, glow, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root',
        kind: 'skinned_bone',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.86, 0.94, 0.08 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.08,
        sternalKeel: 0.14,
        bellyFlat: 0.10,
        muscleProfile: { pectoralBulge: 0.18, ribFluting: 0.12, flankTuck: 0.10, haunchFlare: 0.16 }
    });
    const torsoMesh = markNamedPart(makeMesh('kaiju_torso', torsoSpec.makeTorsoGeo(), matHide));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Ventral countershaded armored belly scutes strictly inside [-0.72 * halfL, +0.72 * halfL]
    for (let i = 0; i < 6; i++) {
        const u = i / 5;
        const zScute = -L.halfL * 0.68 + u * (L.halfL * 1.36);
        const sl = torsoSpec.evalAtZ(zScute);
        const scuteW = sl.rx * 1.18;
        const scuteLen = (L.len * 0.72) / 5.4;
        const scuteGeo = makeCurvedPatch(scuteW, scuteLen, 0.028 * S, 1.15 / Math.max(0.3, sl.rx), 0.12, { segX: 6, segY: 3, oval: 0.35 });
        const scuteMesh = makeMesh(`kaiju_belly_scute_${i + 1}`, scuteGeo, matBelly);
        scuteMesh.position.set(0, sl.botY + 0.024 * S, zScute);
        scuteMesh.rotation.set(Math.PI * 0.5, 0, 0);
        bodyPivot.add(scuteMesh);
    }

    // Muscular static scapula & haunch transition masses blended into torso
    bodyPivot.updateMatrixWorld(true);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.72, scaleY: 1.18, scaleZ: 1.12, seed: sgn > 0 ? 11 : 17 });
        const scapMesh = makeMesh(`kaiju_scapula_${side}`, scapGeo, matHide);
        scapMesh.position.set(sgn * (sFront.rx * 0.72), sFront.cy + sFront.ry * 0.08, L.frontZ + 0.04 * S);
        bodyPivot.add(scapMesh);
        scapMesh.updateMatrixWorld(true);
        blendSeamNormals(scapMesh, scapMesh.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.14 * S);

        const haunchGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.74, scaleY: 1.15, scaleZ: 1.18, seed: sgn > 0 ? 23 : 29 });
        const haunchMesh = makeMesh(`kaiju_haunch_${side}`, haunchGeo, matHide);
        haunchMesh.position.set(sgn * (sRear.rx * 0.74), sRear.cy + sRear.ry * 0.04, L.rearZ - 0.02 * S);
        bodyPivot.add(haunchMesh);
        haunchMesh.updateMatrixWorld(true);
        blendSeamNormals(haunchMesh, haunchMesh.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.14 * S);
    }

    // Sternal plasma reactor core (standard core_pivot contract)
    const chestPt = torsoSpec.evalSurfaceAt(L.halfL * 0.70, Math.PI, -0.02 * S);
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', bodyPivot, [chestPt[0], chestPt[1] + 0.10 * S, chestPt[2] + 0.08 * S], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['z'],
        idleMotion: { spinRpm: 8, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreCradle = makeMesh('kaiju_core_cradle', makeRoundedBox(0.24 * S, 0.24 * S, 0.12 * S, 0.04 * S, 2, 2.3), matDarkScale);
    coreCradle.rotation.set(0.36, 0, Math.PI * 0.25);
    corePivot.add(coreCradle);
    const coreCrystal = markNamedPart(makeMesh('kaiju_plasma_core', makeRoundedBox(0.14 * S, 0.14 * S, 0.14 * S, 0.025 * S, 1, 1.6), matPlasma));
    coreCrystal.position.set(0, 0, 0.035 * S);
    coreCrystal.rotation.set(0.36, 0, Math.PI * 0.25);
    corePivot.add(coreCrystal);

    // Signature jagged dorsal bio-crystal fins (strictly clear of rider_seat |z - saddleZ| <= 0.16*S)
    const finStations = [
        { z: L.halfL * 0.60, h: 0.34 * S * L.spineScale, l: 0.26 * S, t: 0.075 * S, split: false },
        { z: L.halfL * 0.34, h: 0.44 * S * L.spineScale, l: 0.30 * S, t: 0.085 * S, split: false },
        { z: L.saddleZ + 0.02 * S, h: 0.32 * S * L.spineScale, l: 0.26 * S, t: 0.065 * S, split: true },
        { z: -L.halfL * 0.28, h: 0.46 * S * L.spineScale, l: 0.32 * S, t: 0.090 * S, split: false },
        { z: -L.halfL * 0.58, h: 0.36 * S * L.spineScale, l: 0.28 * S, t: 0.078 * S, split: false }
    ];
    for (const [idx, st] of finStations.entries()) {
        const finPts = [
            [-st.l * 0.48, 0],
            [-st.l * 0.62, st.h * 0.48],
            [-st.l * 0.22, st.h * 0.64],
            [-st.l * 0.34, st.h],
            [st.l * 0.18, st.h * 0.72],
            [st.l * 0.48, st.h * 0.32],
            [st.l * 0.42, 0]
        ];
        const finGeo = makeBeveledExtrude(finPts, st.t, 0.012 * S, { axis: 'x', bevelSegments: 2, cornerRadius: 0.014 * S });
        if (st.split) {
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const fr = torsoSpec.evalSurfaceFrameAt(st.z, sgn * 0.46, -0.028 * S);
                const finMesh = makeMesh(`kaiju_dorsal_fin_mid_${side}`, finGeo, matDarkScale);
                finMesh.position.set(...fr.pos);
                finMesh.rotation.set(0, 0, -sgn * 0.34);
                bodyPivot.add(finMesh);
                if (L.armorTier >= 1) {
                    const vein = makeMesh(`kaiju_dorsal_vein_mid_${side}`, makeRoundedBox(st.t * 1.16, st.h * 0.46, st.l * 0.22, 0.008 * S, 1, 2.0), matPlasma);
                    vein.position.set(fr.pos[0] + sgn * 0.04 * S, fr.pos[1] + st.h * 0.34, fr.pos[2] - 0.02 * S);
                    vein.rotation.set(-0.22, 0, -sgn * 0.34);
                    bodyPivot.add(vein);
                }
            }
        } else {
            const topPt = torsoSpec.evalSurfaceAt(st.z, 0, -0.032 * S);
            const finMesh = makeMesh(`kaiju_dorsal_fin_${idx + 1}`, finGeo, matDarkScale);
            finMesh.position.set(topPt[0], topPt[1], topPt[2]);
            finMesh.rotation.set((rand() - 0.5) * 0.05, 0, (rand() - 0.5) * 0.05);
            bodyPivot.add(finMesh);
            if (L.armorTier >= 1) {
                const vein = makeMesh(`kaiju_dorsal_vein_${idx + 1}`, makeRoundedBox(st.t * 1.18, st.h * 0.48, st.l * 0.24, 0.008 * S, 1, 2.0), matPlasma);
                vein.position.set(topPt[0], topPt[1] + st.h * 0.38, topPt[2] - 0.02 * S);
                vein.rotation.set(-0.18, 0, 0);
                bodyPivot.add(vein);
            }
        }
    }

    // Flanking osteoderm armor plates (armorTier >= 2)
    if (L.armorTier >= 2) {
        const flankZs = [L.frontZ - 0.05 * S, L.saddleZ - 0.04 * S, L.rearZ + 0.06 * S];
        for (const [fIdx, fz] of flankZs.entries()) {
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const fr = torsoSpec.evalSurfaceFrameAt(fz, sgn * 1.18, -0.016 * S);
                const plate = makeMesh(`kaiju_flank_osteoderm_${fIdx + 1}_${side}`, makeRoundedBox(0.055 * S, 0.22 * S, 0.30 * S, 0.016 * S, 2, 2.2), matDarkScale);
                plate.position.set(...fr.pos);
                plate.rotation.set(...fr.rotLongitudinal);
                bodyPivot.add(plate);
            }
        }
    }

    // Hero Asymmetric Accent: Left-flank broken containment beacon plate (armorTier >= 1) or wild crystal outcrop (armorTier === 0)
    const asymFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ - 0.08 * S, 0.88, 0.014 * S);
    if (L.armorTier >= 1) {
        const clampPlate = markNamedPart(makeMesh('kaiju_containment_plate_l', makeRoundedBox(0.065 * S, 0.28 * S, 0.34 * S, 0.014 * S, 2, 2.2), matSteel));
        clampPlate.position.set(...asymFrame.pos);
        clampPlate.rotation.set(...asymFrame.rotLongitudinal);
        bodyPivot.add(clampPlate);
        mountSurfaceDecal('kaiju_hazard_stencil', clampPlate, hazardDecalMat, [0.22 * S, 0.16 * S], {
            face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: clampPlate
        });
        const beacon = makeMesh('kaiju_containment_beacon_l', makeRoundedBox(0.05 * S, 0.07 * S, 0.07 * S, 0.014 * S, 1, 2.2), matBrass);
        beacon.position.set(0.036 * S, 0.10 * S, 0.11 * S);
        clampPlate.add(beacon);
    } else {
        const shardGeo = makeBeveledExtrude([[-0.06 * S, 0], [-0.02 * S, 0.24 * S], [0.07 * S, 0.16 * S], [0.06 * S, 0]], 0.055 * S, 0.008 * S, { axis: 'x', bevelSegments: 2 });
        const shard = makeMesh('kaiju_wild_crystal_l', shardGeo, matPlasma);
        shard.position.set(asymFrame.pos[0] - 0.02 * S, asymFrame.pos[1], asymFrame.pos[2]);
        shard.rotation.set(0.18, 0.22, -0.58);
        bodyPivot.add(shard);
    }

    // Heavy industrial containment harness & dorsal stabilizers (armorTier >= 3)
    if (L.armorTier >= 3) {
        const collarZ = L.halfL * 0.66;
        const sCollar = torsoSpec.evalAtZ(collarZ);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const ventFr = torsoSpec.evalSurfaceFrameAt(collarZ, sgn * 0.92, 0.024 * S);
            const pod = makeMesh(`kaiju_containment_vent_${side}`, makeRoundedBox(0.14 * S, 0.24 * S, 0.28 * S, 0.022 * S, 2, 2.2), matSteel);
            pod.position.set(...ventFr.pos);
            pod.rotation.set(...ventFr.rotLongitudinal);
            bodyPivot.add(pod);
            const cell = makeMesh(`kaiju_containment_cell_${side}`, makeRoundedBox(0.155 * S, 0.09 * S, 0.14 * S, 0.012 * S, 1, 2.0), matPlasma);
            cell.position.set(0, 0.02 * S, 0);
            pod.add(cell);
            makeStrutBetween(`kaiju_collar_strut_${side}`,
                [sgn * sCollar.rx * 0.42, sCollar.topY - 0.04 * S, collarZ],
                ventFr.pos, 0.032 * S, matBrass, { embed: 0.02 * S, parent: bodyPivot });
        }
    }

    // Skinned Neck, Dorsal Neck Spines & Ventral Throat Scutes
    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: 0.44 * S,
        craniumH: 0.38 * S,
        snoutW: 0.28 * S,
        snoutH: 0.22 * S,
        snoutDrop: 0.025 * S,
        browRidge: 0.042 * S,
        cheekboneFlare: 0.055 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matHide, {
        scale: S,
        name: 'kaiju_neck',
        zNeck: L.halfL * 0.80,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: Math.max(0.28 * S, L.chestRy * 0.48),
        rMid: 0.23 * S,
        rTip: 0.19 * S,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    for (const [nIdx, u] of [0.24, 0.52, 0.78].entries()) {
        const dInfo = neckRes.evalNeckAt(u, -0.02 * S);
        const hSp = (0.20 - nIdx * 0.03) * S * L.spineScale;
        const nFinGeo = makeBeveledExtrude([[-0.08 * S, 0], [-0.05 * S, hSp], [0.06 * S, hSp * 0.52], [0.07 * S, 0]], 0.05 * S, 0.008 * S, { axis: 'x', bevelSegments: 2 });
        const nFin = makeMesh(`kaiju_neck_spine_${nIdx + 1}`, nFinGeo, matDarkScale);
        nFin.position.set(...dInfo.localPos);
        nFin.rotation.set(-0.28, 0, 0);
        dInfo.bone.add(nFin);

        const vInfo = neckRes.evalNeckSurfaceAt(u, Math.PI, -0.014 * S);
        const tScute = makeMesh(`kaiju_throat_scute_${nIdx + 1}`, makeRoundedBox(0.24 * S, 0.045 * S, 0.14 * S, 0.014 * S, 1, 2.3), matBelly);
        tScute.position.set(...vInfo.localPos);
        tScute.rotation.set(vInfo.rotX, 0, 0);
        vInfo.bone.add(tScute);
    }

    // Articulated Head, Craniofacial Features, Asymmetric Brow Horns & Conformed Crest Armor
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look',
        kind: 'skinned_bone',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-45, 45], z: [-18, 18] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pose_offset', [0.14, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('kaiju_head', makeCreatureHeadLoft(headSpec), matHide));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matHide,
        primary: matHide,
        trim: matBone,
        horn: matBone,
        trimDark: matDarkScale,
        gum: matGum,
        teeth: matBone,
        tongue: matGum
    }, {
        faceHost: headOffset,
        archetypeRole: 'draconic',
        irisColor: plasmaHex,
        pupilShape: 'slit',
        hasArticulatedJaw: true,
        jawOpenRatio: 0.22,
        fangPairs: 3
    });

    // Asymmetric brow horns: left full swept, right battle-chipped shorter
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hRoot = evalCreatureHeadPoint(headSpec, 0.26, sgn * 48, -0.02 * S);
        const isChipped = side === 'r';
        const hornPts = isChipped
            ? [hRoot, [hRoot[0] + sgn * 0.11 * S, hRoot[1] + 0.12 * S, hRoot[2] - 0.12 * S], [hRoot[0] + sgn * 0.16 * S, hRoot[1] + 0.19 * S, hRoot[2] - 0.22 * S]]
            : [hRoot, [hRoot[0] + sgn * 0.14 * S, hRoot[1] + 0.16 * S, hRoot[2] - 0.16 * S], [hRoot[0] + sgn * 0.22 * S, hRoot[1] + 0.30 * S, hRoot[2] - 0.38 * S], [hRoot[0] + sgn * 0.20 * S, hRoot[1] + 0.38 * S, hRoot[2] - 0.50 * S]];
        const hornRadii = isChipped
            ? [0.058 * S, 0.044 * S, 0.032 * S]
            : [0.060 * S, 0.046 * S, 0.028 * S, 0.010 * S];
        const hornMesh = makeMesh(`kaiju_brow_horn_${side}`, makeTaperedTube(hornPts, hornRadii, 12, 8, { capEnds: true }), matBone);
        headOffset.add(hornMesh);
    }

    if (L.armorTier >= 2) {
        const crestGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.06, tEnd: 0.72, clearance: 0.014 * S, spanAngleDeg: 70, thickness: 0.026 * S, crestHeight: 0.036 * S
        });
        headOffset.add(markNamedPart(makeMesh('kaiju_brow_armor', crestGeo, matDarkScale)));
    }

    // 4 Muscular Digitigrade Quadruped Legs (strictly obeying Front +X/-X and Rear -X/+X/-X sign law)
    const deg = Math.PI / 180;
    let frontLegLenVal = L.hipY - 0.08 * S;
    let rearLegLenVal = L.hipY - 0.08 * S;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 12 : -20;
        const lowerX = isFront ? -16 : 40;
        const ankleX = isFront ? -4 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.09 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLenVal = totalDrop;
        else rearLegLenVal = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matHide, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.20 : 0.22) * S,
                rJoint: 0.145 * S,
                rEnd: 0.115 * S,
                chubbyFlare: 0.22,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.74), originY, zPos],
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

            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'reptile_talon', {
                primary: matHide, claw: matBone, pad: matDarkScale
            }, { scale: S * 1.48 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);

            if (L.armorTier >= 2) {
                const cuffGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.76,
                    clearance: 0.016 * S, flareTop: 0.016 * S, flareBot: 0.008 * S, radialSeg: 10
                });
                const cuffMesh = makeMesh(`kaiju_shin_guard_${prefix}${side}`, cuffGeo, L.armorTier >= 3 && isFront ? matSteel : matDarkScale);
                leg.lowerAttachFrame.add(cuffMesh);
            }
        }
    }

    // Sweeping Skinned Kaiju Tail with Dorsal Crystal Spines & Spiked Tail Club
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matHide, {
        scale: S,
        style: 'terrestrial',
        name: 'kaiju_tail',
        zAttach: -L.halfL * 0.80,
        points: [
            [0, 0, 0],
            [0, -0.10 * S, -L.tailLen * 0.35],
            [0.08 * S, -0.18 * S, -L.tailLen * 0.70],
            [0.16 * S, -0.06 * S, -L.tailLen]
        ],
        radii: [0.25 * S, 0.18 * S, 0.115 * S, 0.052 * S],
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (const [tIdx, b] of tailRes.bones.entries()) {
        registerJoint(b, {
            role: 'tail_wag',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'y'],
            limitsDeg: { x: [-22, 28], y: [-38, 38] }
        });
        if (tIdx < 2) {
            const tFinH = (0.24 - tIdx * 0.06) * S * L.spineScale;
            const tFinGeo = makeBeveledExtrude([[-0.10 * S, 0], [-0.08 * S, tFinH], [0.06 * S, tFinH * 0.55], [0.08 * S, 0]], 0.048 * S, 0.008 * S, { axis: 'x', bevelSegments: 2 });
            const tFin = makeMesh(`kaiju_tail_fin_${tIdx + 1}`, tFinGeo, matDarkScale);
            tFin.position.set(0, (0.14 - tIdx * 0.03) * S, -0.18 * S);
            b.add(tFin);
        }
    }
    const tailClub = markNamedPart(makeMesh('kaiju_tail_club', makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.92, scaleZ: 1.55, seed: 73 }), matDarkScale));
    tailClub.position.set(0, 0, -0.06 * S);
    tailRes.tipBone.add(tailClub);
    if (L.armorTier >= 1) {
        const clubCore = makeMesh('kaiju_tail_core', makeRoundedBox(0.08 * S, 0.08 * S, 0.16 * S, 0.015 * S, 1, 2.0), matPlasma);
        clubCore.position.set(0, 0.04 * S, -0.08 * S);
        tailRes.tipBone.add(clubCore);
    }

    // Standard Sockets & Analytical Colliders
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.036 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, 0.24 * S, 0.08 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthParent = (faceRes && faceRes.jawHost) ? faceRes.jawHost : headOffset;
    const mouthPos = (faceRes && faceRes.jawMouthAnchorLocal) ? faceRes.jawMouthAnchorLocal : [0, -0.06 * S, L.headLen * 0.78];
    addSocket('mouth_fx', mouthParent, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });
    const mountFr = torsoSpec.evalSurfaceFrameAt(L.frontZ - 0.06 * S, -0.78, 0.04 * S);
    addSocket('shoulder_mount_r', bodyPivot, mountFr.pos, [0, 0, 0], { accepts: ['weapon_ranged'] });

    addAutoCollider(torsoMesh, { name: 'col_kaiju_torso', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_kaiju_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontLegLenVal + rearLegLenVal) * 0.5).toFixed(4)),
            frontLegLength: Number(frontLegLenVal.toFixed(4)),
            rearLegLength: Number(rearLegLenVal.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}