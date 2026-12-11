// Asset: magma_hound | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Volcanic quadruped hound with basalt hide, localized magma fissures, articulated jaw & digitigrade legs.

export const meta = {
    id: 'magma_hound',
    name: 'Magma Hound',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_sockets', 'combat_creature'],
    sceneTags: ['hound', 'wolf', 'magma', 'volcanic', 'fire', 'creature', 'quadruped', 'monster'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'basalt_ember', options: ['basalt_ember', 'obsidian_blaze', 'ashen_sulfur'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.08, min: 0.94, max: 1.24, step: 0.06 },
        crestScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.65, max: 1.35, step: 0.1 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Basalt Ember Hound', values: { colorway: 'basalt_ember', accentColor: '', bodyLength: 1.08, crestScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ember Pup', values: { colorway: 'basalt_ember', accentColor: '', bodyLength: 0.94, crestScale: 0.65, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Alpha Magma Behemoth', values: { colorway: 'obsidian_blaze', accentColor: '', bodyLength: 1.24, crestScale: 1.35, armorTier: 3, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Erupting Hellhound', values: { colorway: 'obsidian_blaze', accentColor: '#FF5A1F', bodyLength: 1.12, crestScale: 1.15, armorTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sulfur Ridge Stalker', values: { colorway: 'ashen_sulfur', accentColor: '#FFD000', bodyLength: 1.18, crestScale: 0.85, armorTier: 1, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['volcanic_lava_golem', 'obsidian_fire_axe', 'volcanic_basalt_spire', 'molten_ember_core'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, makeCanvasDecal, mountSurfaceDecal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeConformedHeadArmor, makeConformedLimbCuff,
        makeSkinnedLimb, makeSculptedPawOrHoof, blendSeamNormals,
        makeRoundedBox, makeBeveledExtrude, makeCurvedPatch, makeSmoothBlob, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['basalt_ember', 'obsidian_blaze', 'ashen_sulfur'], 'basalt_ember');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.94, 1.24, 1.08);
    const crestScale = clamp(options.crestScale, 0.65, 1.35, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, crestScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        basalt_ember: { hide: '#363338', belly: '#5C4944', crust: '#221F26', metal: '#626973', magma: '#FF5E1A', claw: '#1B181E', eyeIris: '#FF9E2C' },
        obsidian_blaze: { hide: '#242530', belly: '#483942', crust: '#161720', metal: '#8E96A4', magma: '#FF3B30', claw: '#141418', eyeIris: '#FF4500' },
        ashen_sulfur: { hide: '#4A4B52', belly: '#756857', crust: '#2C2D34', metal: '#C99A45', magma: '#FFB800', claw: '#242226', eyeIris: '#FFE033' }
    };
    const pal = PALETTES[colorway] || PALETTES.basalt_ember;
    const magmaHex = resolveHex(accentColor, pal.magma);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.235 * S,
        chestRy: 0.255 * S,
        hipY: 0.64 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.31 * S,
        seatZ: 0.0,
        headLen: 0.37 * S,
        neckH: 0.30 * S,
        neckFwd: 0.28 * S,
        crestS: crestScale * S,
        armorTier
    });

    const matHide = makeMat('mat_hound_hide', 'organic_skin', {
        color: pal.hide, roughness: 0.78, metalness: 0.03, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_hound_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.68, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matCrust = makeMat('mat_hound_crust', 'stone_mineral', {
        color: pal.crust, roughness: 0.88, metalness: 0.04, microKind: 'scales'
    });
    const matMetal = makeMat('mat_hound_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matClaw = makeMat('mat_hound_claw', 'secondary_trim', {
        color: pal.claw, roughness: 0.44, metalness: 0.06, microKind: 'horn_bone'
    });
    const matGum = makeMat('mat_hound_gum', 'organic_skin', {
        color: '#4A2024', roughness: 0.52, metalness: 0.02
    });
    const matTeeth = makeMat('mat_hound_teeth', 'secondary_trim', {
        color: '#EFE7D6', roughness: 0.24, metalness: 0.04
    });
    const matMagma = makeMat('mat_hound_magma', 'emissive_core', {
        color: magmaHex, roughness: 0.14, metalness: 0.08,
        emissive: magmaHex, emissiveIntensity: nightMode ? 1.55 : 0.55,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.55,
        nightEmissive: magmaHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matBrandDecal = makeCanvasDecal('mat_hound_brand_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#1C1920';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = magmaHex;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = magmaHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.58);
        ctx.lineTo(cx + rad * 0.36, cy + rad * 0.12);
        ctx.lineTo(cx, cy + rad * 0.56);
        ctx.lineTo(cx - rad * 0.36, cy + rad * 0.12);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF0C2';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.28);
        ctx.lineTo(cx + rad * 0.15, cy + rad * 0.08);
        ctx.lineTo(cx, cy + rad * 0.28);
        ctx.lineTo(cx - rad * 0.15, cy + rad * 0.08);
        ctx.closePath();
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.36, metalness: 0.12,
        emissive: magmaHex, emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.35,
        nightEmissive: magmaHex, nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.basalt_ember;
        const mHex = rHex(applied.accentColor, p.magma);
        if (matByName.mat_hound_hide) matByName.mat_hound_hide.color.set(p.hide);
        if (matByName.mat_hound_belly) matByName.mat_hound_belly.color.set(p.belly);
        if (matByName.mat_hound_crust) matByName.mat_hound_crust.color.set(p.crust);
        if (matByName.mat_hound_metal) matByName.mat_hound_metal.color.set(p.metal);
        if (matByName.mat_hound_claw) matByName.mat_hound_claw.color.set(p.claw);
        if (matByName.mat_hound_magma) {
            matByName.mat_hound_magma.color.set(mHex);
            setDayEmissive(matByName.mat_hound_magma, mHex, 0.55);
            setNightEmissive(matByName.mat_hound_magma, mHex, 1.55);
        }
        if (matByName.mat_hound_brand_decal) {
            setDayEmissive(matByName.mat_hound_brand_decal, mHex, 0.35);
            setNightEmissive(matByName.mat_hound_brand_decal, mHex, 1.15);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.78, 0.88, 0.035 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.08,
        sternalKeel: 0.16,
        bellyFlat: 0.06,
        muscleProfile: { pectoralBulge: 0.18, ribFluting: 0.08, flankTuck: 0.14, haunchFlare: 0.16 }
    });
    const torsoMesh = markNamedPart(makeMesh('hound_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 20, radialSeg: 16 }), matHide));
    bodyPivot.add(torsoMesh);

    const bellyZs = [-L.halfL * 0.44, 0, L.halfL * 0.42];
    for (const [idx, zPos] of bellyZs.entries()) {
        const sSlice = torsoSpec.evalAtZ(zPos);
        const patchGeo = makeCurvedPatch(sSlice.rx * 1.18, L.len * 0.24, 0.016 * S, 2.2 / S, 0.35 / S, { segX: 6, segY: 3, oval: 0.85 });
        const patch = makeMesh(`hound_belly_patch_${idx + 1}`, patchGeo, matBelly);
        patch.position.set(0, sSlice.botY + 0.010 * S, zPos);
        patch.rotation.set(Math.PI * 0.5, 0, 0);
        bodyPivot.add(patch);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sFront = torsoSpec.evalAtZ(L.frontZ);
        const scapGeo = makeSmoothBlob(0.115 * S, { wSeg: 10, hSeg: 8, scaleX: 0.72, scaleY: 1.15, scaleZ: 1.05, amp: 0.08, seed: 11 + (sgn > 0 ? 1 : 2) });
        const scap = makeMesh(`hound_scapula_${side}`, scapGeo, matHide);
        scap.position.set(sgn * (sFront.rx * 0.78), sFront.cy + 0.02 * S, L.frontZ - 0.02 * S);
        bodyPivot.add(scap);
        blendSeamNormals(scap, null, torsoMesh, null, 0.045 * S);

        const sRear = torsoSpec.evalAtZ(L.rearZ);
        const haunchGeo = makeSmoothBlob(0.125 * S, { wSeg: 10, hSeg: 8, scaleX: 0.76, scaleY: 1.18, scaleZ: 1.12, amp: 0.08, seed: 23 + (sgn > 0 ? 1 : 2) });
        const haunch = makeMesh(`hound_haunch_${side}`, haunchGeo, matHide);
        haunch.position.set(sgn * (sRear.rx * 0.78), sRear.cy + 0.015 * S, L.rearZ + 0.02 * S);
        bodyPivot.add(haunch);
        blendSeamNormals(haunch, null, torsoMesh, null, 0.045 * S);
    }

    const ventZs = [L.frontZ - 0.06 * S, 0.02 * S, L.rearZ + 0.08 * S];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (const [idx, zPos] of ventZs.entries()) {
            const ang = sgn * (0.92 + idx * 0.12);
            const fCore = torsoSpec.evalSurfaceFrameAt(zPos, ang, 0.002 * S);
            const ventGeo = makeRoundedBox(0.016 * S, 0.024 * S, 0.11 * S, 0.005 * S, 1, 2.3);
            const vent = makeMesh(`hound_magma_vent_${side}_${idx + 1}`, ventGeo, matMagma);
            vent.position.set(...fCore.pos);
            vent.rotation.set(fCore.rotLongitudinal[0] + (rand() - 0.5) * 0.06, fCore.rotLongitudinal[1], fCore.rotLongitudinal[2] + sgn * 0.22);
            bodyPivot.add(vent);

            const fLip = torsoSpec.evalSurfaceFrameAt(zPos, ang - sgn * 0.14, 0.009 * S);
            const lipGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.020 * S, 0.022 * S, 0.125 * S, 0.004 * S, 1, 2.1)), 0.12);
            const lip = makeMesh(`hound_vent_lip_${side}_${idx + 1}`, lipGeo, matCrust);
            lip.position.set(...fLip.pos);
            lip.rotation.set(fLip.rotLongitudinal[0], fLip.rotLongitudinal[1], fLip.rotLongitudinal[2] + sgn * 0.18);
            bodyPivot.add(lip);
        }
    }

    const scarFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ - 0.05 * S, 1.18, -0.006 * S);
    const scarShardA = makeMesh('hound_scar_crystal_l_1', bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.024 * S, 0.062 * S * crestScale, 0.028 * S, 0.005 * S, 1, 2.1, 0.45)), 0.16), matMagma);
    scarShardA.position.set(...scarFrame.pos);
    scarShardA.rotation.set(0.28, 0.22, -0.68);
    bodyPivot.add(scarShardA);

    const scarShardB = makeMesh('hound_scar_crystal_l_2', bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.018 * S, 0.044 * S * crestScale, 0.022 * S, 0.004 * S, 1, 2.1, 0.45)), 0.14), matCrust);
    scarShardB.position.set(scarFrame.pos[0] + 0.008 * S, scarFrame.pos[1] - 0.014 * S, scarFrame.pos[2] - 0.032 * S);
    scarShardB.rotation.set(-0.22, 0.14, -0.82);
    bodyPivot.add(scarShardB);

    const headSpec = {
        headProfile: 'canine_fox',
        headLen: L.headLen,
        craniumW: 0.21 * S,
        craniumH: 0.195 * S,
        snoutW: 0.115 * S,
        snoutH: 0.105 * S,
        snoutDrop: 0.018 * S,
        browRidge: 0.024 * S,
        cheekboneFlare: 0.020 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matHide, {
        scale: S, name: 'hound_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.135 * S, rMid: 0.115 * S, rTip: 0.092 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    const neckSpineUs = [0.22, 0.48, 0.72];
    for (const [idx, u] of neckSpineUs.entries()) {
        const info = neckRes.evalNeckAt(u, -0.010 * S);
        const hSpire = (0.072 - idx * 0.010) * L.crestS;
        const spineGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.026 * S, hSpire, 0.056 * S, 0.006 * S, 1, 2.1, 0.35)), 0.14);
        const spine = makeMesh(`hound_neck_spine_${idx + 1}`, spineGeo, matCrust);
        spine.position.set(info.localPos[0], info.localPos[1] + hSpire * 0.32, info.localPos[2]);
        spine.rotation.set(-0.34 + (rand() - 0.5) * 0.05, 0, (rand() - 0.5) * 0.06);
        info.bone.add(spine);

        const emberGeo = makeRoundedBox(0.030 * S, 0.018 * S, 0.034 * S, 0.005 * S, 1, 2.3);
        const ember = makeMesh(`hound_neck_ember_${idx + 1}`, emberGeo, matMagma);
        ember.position.set(info.localPos[0], info.localPos[1] + 0.004 * S, info.localPos[2]);
        info.bone.add(ember);
    }

    for (const [idx, u] of [0.28, 0.56].entries()) {
        const tInfo = neckRes.evalNeckSurfaceAt(u, Math.PI, -0.006 * S);
        const scuteGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.074 * S, 0.022 * S, 0.058 * S, 0.005 * S, 1, 2.2)), 0.10);
        const scute = makeMesh(`hound_throat_scute_${idx + 1}`, scuteGeo, matCrust);
        scute.position.set(...tInfo.localPos);
        scute.rotation.set(tInfo.rotX, 0, 0);
        tInfo.bone.add(scute);
    }

    if (armorTier >= 1) {
        const collarInfo = neckRes.evalNeckAt(0.18, 0);
        const rCollar = collarInfo.radius + 0.018 * S;
        const collarPts = [];
        for (let i = 0; i <= 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            collarPts.push([Math.sin(a) * rCollar, Math.cos(a) * rCollar * 0.92, 0]);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.020 * S, 18, 8, { closed: true, profile: 'd_trim', aspect: 1.35 });
        const collarMesh = markNamedPart(makeMesh('hound_iron_collar', collarGeo, matMetal));
        collarMesh.position.set(0, 0, 0.02 * S);
        collarMesh.rotation.set(0.32, 0, 0);
        neckRes.bones[0].add(collarMesh);

        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 + 0.35;
            const studGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.018 * S, 0.026 * S, 0.018 * S, 0.004 * S, 1, 2.2, 0.42)), 0.12);
            const stud = makeMesh(`hound_collar_stud_${i + 1}`, studGeo, matMetal);
            stud.position.set(Math.sin(a) * (rCollar + 0.014 * S), Math.cos(a) * (rCollar * 0.92 + 0.014 * S), 0.02 * S);
            stud.rotation.set(0.32, 0, -a);
            neckRes.bones[0].add(stud);
        }

        const rTag = 0.036 * S;
        const tagGeo = makeRoundedBox(rTag * 2, rTag * 2, 0.014 * S, 0.008 * S, 2, 2.4);
        const tagMesh = makeMesh('hound_collar_tag_r', tagGeo, matMetal);
        tagMesh.position.set(-rCollar * 0.48, -rCollar * 0.94, 0.055 * S);
        tagMesh.rotation.set(0.18, -0.35, 0.15);
        neckRes.bones[0].add(tagMesh);
        mountSurfaceDecal('hound_brand_emblem', tagMesh, matBrandDecal, [rTag * 1.65, rTag * 1.65], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-50, 50], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('hound_head', makeCreatureHeadLoft(headSpec), matHide));
    headOffset.add(headMesh);

    const facial = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matHide, primary: matHide, trim: matCrust, horn: matClaw, gum: matGum, teeth: matTeeth
    }, {
        faceHost: headOffset,
        archetypeRole: 'canine_fox',
        irisColor: pal.eyeIris,
        pupilShape: 'slit',
        browFierceness: 0.78,
        hasArticulatedJaw: true,
        fangPairs: 2,
        attachCorrectives: true
    });

    const earPts = [[0, 0], [0.034 * S, 0.015 * S], [0.026 * S, 0.095 * S], [0.004 * S, 0.145 * S], [-0.022 * S, 0.088 * S], [-0.030 * S, 0.012 * S]];
    const earInnerPts = [[0, 0.012 * S], [0.018 * S, 0.024 * S], [0.014 * S, 0.078 * S], [0.002 * S, 0.112 * S], [-0.012 * S, 0.072 * S], [-0.016 * S, 0.022 * S]];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalCreatureHeadPoint(headSpec, 0.20, sgn * 50, -0.010 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headOffset, earAnchor, {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 25], z: [-25, 25] }
        });
        const earOff = makeBoneOffset(earPivot, `ear_${side}_offset`, [-0.22, sgn * 0.24, -sgn * 0.32], [0, 0, 0], { isPreview: false });
        const earGeo = makeBeveledExtrude(earPts, 0.014 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 });
        earOff.add(makeMesh(`hound_ear_${side}`, earGeo, matHide));
        const innerGeo = makeBeveledExtrude(earInnerPts, 0.008 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });
        const innerEar = makeMesh(`hound_ear_inner_${side}`, innerGeo, matBelly);
        innerEar.position.set(0, 0, 0.006 * S);
        earOff.add(innerEar);
    }

    if (armorTier >= 2) {
        const chamClearance = 0.012 * S;
        const chamThick = 0.014 * S;
        const chamCrest = 0.018 * L.crestS;
        const chamGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.14, tEnd: 0.68, clearance: chamClearance,
            spanAngleDeg: 72, thickness: chamThick, crestHeight: chamCrest
        });
        headOffset.add(markNamedPart(makeMesh('hound_brow_chamfron', chamGeo, matCrust)));

        const browPt = evalCreatureHeadPoint(headSpec, 0.34, 0, chamClearance + chamThick + chamCrest + 0.006 * S);
        const browEmber = makeMesh('hound_brow_ember', bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.026 * S, 0.020 * S, 0.044 * S, 0.005 * S, 1, 2.2)), 0.14), matMagma);
        browEmber.position.set(...browPt);
        browEmber.rotation.set(0.18, 0, 0);
        headOffset.add(browEmber);
    }

    if (armorTier >= 3) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const lenMul = side === 'r' ? 0.78 : 1.0;
            const hRoot = evalCreatureHeadPoint(headSpec, 0.16, sgn * 36, -0.012 * S);
            const hPts = [
                hRoot,
                [hRoot[0] + sgn * 0.055 * S, hRoot[1] + 0.068 * L.crestS * lenMul, hRoot[2] - 0.055 * S * lenMul],
                [hRoot[0] + sgn * 0.088 * S * lenMul, hRoot[1] + 0.115 * L.crestS * lenMul, hRoot[2] - 0.145 * S * lenMul]
            ];
            const hornGeo = bakeConvexEdgeHighlight(makeFaceted(makeTaperedTube(hPts, [0.026 * S, 0.018 * S, side === 'r' ? 0.011 * S : 0.004 * S], 10, 7)), 0.14);
            headOffset.add(markNamedPart(makeMesh(`hound_horn_${side}`, hornGeo, matClaw)));
        }
    }

    const deg = Math.PI / 180;
    let frontLegLen = 0;
    let rearLegLen = 0;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 11 : -20;
        const lowerX = isFront ? -15 : 40;
        const ankleX = isFront ? 4 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.048 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matHide, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.086 : 0.094) * S,
                rJoint: 0.056 * S,
                rEnd: 0.042 * S,
                chubbyFlare: 0.20,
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

            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'canine_paw', {
                primary: matHide, claw: matClaw, pad: matMagma
            }, { scale: S * 0.94 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);

            if (armorTier >= 2 && isFront) {
                const cuffGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.20, yEndFrac: 0.72,
                    clearance: 0.010 * S, flareTop: 0.012 * S, flareBot: 0.006 * S, radialSeg: 10
                });
                const cuff = makeMesh(`hound_bracer_${prefix}${side}`, cuffGeo, matCrust);
                cuff.position.set(0, 0, 0);
                leg.lowerAttachFrame.add(cuff);
            }
        }
    }

    if (armorTier >= 1) {
        const dorsalSpecs = [
            { z: L.frontZ + 0.06 * S, h: 0.088 * L.crestS, w: 0.036 * S },
            { z: L.frontZ - 0.06 * S, h: 0.074 * L.crestS, w: 0.032 * S },
            { z: L.rearZ + 0.08 * S, h: 0.066 * L.crestS, w: 0.030 * S },
            { z: L.rearZ - 0.04 * S, h: 0.056 * L.crestS, w: 0.026 * S }
        ];
        for (const [idx, sp] of dorsalSpecs.entries()) {
            const pt = torsoSpec.evalSurfaceAt(sp.z, 0, -0.012 * S);
            const plateGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(sp.w, sp.h, 0.078 * S, 0.006 * S, 1, 2.1, 0.36)), 0.14);
            const plate = makeMesh(`hound_dorsal_plate_${idx + 1}`, plateGeo, matCrust);
            plate.position.set(pt[0], pt[1] + sp.h * 0.32, pt[2]);
            plate.rotation.set(-0.28 + (rand() - 0.5) * 0.06, 0, (rand() - 0.5) * 0.05);
            bodyPivot.add(plate);

            const coreGeo = makeRoundedBox(sp.w * 1.15, 0.018 * S, 0.038 * S, 0.004 * S, 1, 2.3);
            const core = makeMesh(`hound_dorsal_core_${idx + 1}`, coreGeo, matMagma);
            core.position.set(pt[0], pt[1] + 0.008 * S, pt[2]);
            bodyPivot.add(core);
        }
    }

    if (armorTier >= 2) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const shFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ + 0.02 * S, sgn * 1.02, 0.012 * S);
            const shGeo = makeCurvedPatch(0.16 * S, 0.14 * S, 0.018 * S, 2.6 / S, 1.4 / S, { segX: 6, segY: 4, oval: 0.88 });
            const shPlate = makeMesh(`hound_shoulder_plate_${side}`, shGeo, matCrust);
            shPlate.position.set(...shFrame.pos);
            shPlate.rotation.set(shFrame.rotLongitudinal[0], shFrame.rotLongitudinal[1] + sgn * Math.PI * 0.5, shFrame.rotLongitudinal[2]);
            bodyPivot.add(shPlate);
        }
    }

    if (armorTier >= 3) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const rpFrame = torsoSpec.evalSurfaceFrameAt(L.rearZ, sgn * 1.10, 0.012 * S);
            const rpGeo = makeCurvedPatch(0.15 * S, 0.13 * S, 0.018 * S, 2.5 / S, 1.3 / S, { segX: 6, segY: 4, oval: 0.85 });
            const rpPlate = makeMesh(`hound_rump_plate_${side}`, rpGeo, matCrust);
            rpPlate.position.set(...rpFrame.pos);
            rpPlate.rotation.set(rpFrame.rotLongitudinal[0], rpFrame.rotLongitudinal[1] + sgn * Math.PI * 0.5, rpFrame.rotLongitudinal[2]);
            bodyPivot.add(rpPlate);
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matHide, {
        scale: S, style: 'terrestrial', name: 'hound_tail',
        points: [[0, 0, 0], [0, 0.06 * S, -0.17 * S], [0, 0.16 * S, -0.32 * S], [0, 0.25 * S, -0.42 * S]],
        radii: [0.050 * S, 0.042 * S, 0.030 * S, 0.016 * S],
        boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-28, 32], y: [-40, 40] } });
    }

    const tipCoreGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob((armorTier >= 3 ? 0.052 : 0.036) * S, { wSeg: 8, hSeg: 6, scaleX: 0.85, scaleY: 0.85, scaleZ: 1.45, amp: 0.18, seed: 47 })), 0.16);
    const tipCore = makeMesh('hound_tail_ember_tip', tipCoreGeo, matMagma);
    tipCore.position.set(0, 0, 0);
    tailRes.tipBone.add(tipCore);

    if (armorTier >= 3) {
        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2 + 0.4;
            const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.016 * S, 0.048 * L.crestS, 0.016 * S, 0.004 * S, 1, 2.1, 0.35)), 0.14);
            const spike = makeMesh(`hound_tail_spike_${i + 1}`, spikeGeo, matCrust);
            spike.position.set(Math.cos(a) * 0.034 * S, Math.sin(a) * 0.034 * S, -0.012 * S);
            spike.rotation.set(0.35, 0, a - Math.PI * 0.5);
            tailRes.tipBone.add(spike);
        }
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.seatZ, 0, 0.020 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, 0.125 * S, 0.03 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthHost = (facial && facial.jawPivot) ? facial.jawPivot : headOffset;
    const mouthPos = (facial && facial.jawMouthAnchorLocal) ? facial.jawMouthAnchorLocal : [0, -0.03 * S, L.headLen * 0.78];
    addSocket('mouth_fx', mouthHost, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_hound_torso', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_hound_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontLegLen + rearLegLen) * 0.5).toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            hockHeight: Number((rearLegLen * 0.22).toFixed(4))
        }
    });
}