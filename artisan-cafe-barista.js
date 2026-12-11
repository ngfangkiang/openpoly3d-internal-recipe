// Asset: artisan_cafe_barista | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Artisan Cafe Barista | Hybrid Skinned Biped (lite_11 / standard_15)
// Features: Rolled-sleeve shirt, conformed bib/bistro apron, cross-back leather straps, spectacles, cap/beanie

export const meta = {
    id: 'artisan_cafe_barista',
    name: 'Artisan Cafe Barista',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'barista', 'cafe', 'coffee', 'artisan', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'espresso_roast', options: ['espresso_roast', 'matcha_latte', 'velvet_mocha'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        headgearStyle: { type: 'select', group: 'structure', default: 'flat_cap', options: ['none', 'flat_cap', 'knit_beanie'] },
        apronStyle: { type: 'select', group: 'structure', default: 'bib_apron', options: ['bib_apron', 'waist_bistro'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Espresso Roaster', values: { colorway: 'espresso_roast', accentColor: '', buildWidth: 1.0, headgearStyle: 'flat_cap', apronStyle: 'bib_apron', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bistro Junior', values: { colorway: 'espresso_roast', accentColor: '', buildWidth: 0.88, headgearStyle: 'none', apronStyle: 'waist_bistro', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Head Roaster', values: { colorway: 'velvet_mocha', accentColor: '', buildWidth: 1.16, headgearStyle: 'knit_beanie', apronStyle: 'bib_apron', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Late Night Cafe', values: { colorway: 'velvet_mocha', accentColor: '#FF9E2C', buildWidth: 1.0, headgearStyle: 'knit_beanie', apronStyle: 'bib_apron', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Matcha Sommelier', values: { colorway: 'matcha_latte', accentColor: '#3FB950', buildWidth: 0.96, headgearStyle: 'flat_cap', apronStyle: 'waist_bistro', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['espresso_machine_station', 'latte_art_mug', 'cafe_pastry_counter', 'wooden_cafe_stool'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeSmoothBlob, makeTaperedTube, makeStrutBetween, makeVinylHead, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle, evalVinylHeadPoint,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['espresso_roast', 'matcha_latte', 'velvet_mocha'], 'espresso_roast');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const headgearStyle = pick(options.headgearStyle, ['none', 'flat_cap', 'knit_beanie'], 'flat_cap');
    const apronStyle = pick(options.apronStyle, ['bib_apron', 'waist_bistro'], 'bib_apron');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, headgearStyle, apronStyle, nightMode, scale: S });

    const PALETTES = {
        espresso_roast: {
            shirt: '#F3E9DC', apron: '#2F4F3E', pants: '#2E3A4A', leather: '#6E4726',
            metal: '#D4A24C', skin: '#F4C6A8', hair: '#3B2820', cap: '#4A3528',
            towel: '#FFF6E5', accent: '#FF9E2C'
        },
        matcha_latte: {
            shirt: '#F5F0E1', apron: '#4C7A57', pants: '#3A434D', leather: '#9C6B3F',
            metal: '#D9B25F', skin: '#F5CBB0', hair: '#2E241E', cap: '#3E5C45',
            towel: '#F7E7CE', accent: '#3FB950'
        },
        velvet_mocha: {
            shirt: '#3A3D45', apron: '#6B2D38', pants: '#262A34', leather: '#452B1A',
            metal: '#CC8445', skin: '#EBC0A2', hair: '#262A34', cap: '#34292B',
            towel: '#E8DDD0', accent: '#FF9E2C'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.espresso_roast;
    const accentHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.24 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_barista_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matShirt = makeMat('mat_barista_shirt', 'primary_surface', { color: pal.shirt, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matApron = makeMat('mat_barista_apron', 'cloth_accent', { color: pal.apron, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matPants = makeMat('mat_barista_pants', 'secondary_trim', { color: pal.pants, roughness: 0.82, metalness: 0.02, microKind: 'cloth' });
    const matLeather = makeMat('mat_barista_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_barista_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_barista_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matCap = makeMat('mat_barista_cap', 'cloth_accent', { color: pal.cap, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matTowel = makeMat('mat_barista_towel', 'cloth_accent', { color: pal.towel, roughness: 0.90, metalness: 0.01, microKind: 'cloth_fold' });
    const matBlush = makeMat('mat_barista_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.42, metalness: 0.0 });
    const matGlass = makeMat('mat_barista_glass', 'glass_clear', {
        color: '#DCEEF8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.30, depthWrite: false
    });
    const matPin = makeMat('mat_barista_pin', 'emissive_core', {
        color: accentHex, roughness: 0.14, metalness: 0.18,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.35 : 0.20,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.20,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matBadge = makeCanvasDecal('decal_barista_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3B2820';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.05;
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.roundRect(w * 0.30, h * 0.40, w * 0.36, h * 0.28, w * 0.06);
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(w * 0.67, h * 0.53, w * 0.09, -Math.PI * 0.45, Math.PI * 0.45);
        ctx.stroke();
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = w * 0.032;
        for (const sx of [0.40, 0.48, 0.56]) {
            ctx.beginPath();
            ctx.moveTo(w * sx, h * 0.34);
            ctx.quadraticCurveTo(w * (sx + 0.03), h * 0.28, w * sx, h * 0.22);
            ctx.stroke();
        }
        ctx.fillStyle = '#D4A24C';
        ctx.font = `bold ${Math.round(h * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ROAST', w * 0.5, h * 0.80, w * 0.68);
    }, { size: 256, clipCircle: true, transparent: true, roughness: 0.42, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.espresso_roast;
        const acc = rHex(applied.accentColor, p.accent);
        if (matByName.mat_barista_shirt) matByName.mat_barista_shirt.color.set(p.shirt);
        if (matByName.mat_barista_apron) matByName.mat_barista_apron.color.set(p.apron);
        if (matByName.mat_barista_pants) matByName.mat_barista_pants.color.set(p.pants);
        if (matByName.mat_barista_leather) matByName.mat_barista_leather.color.set(p.leather);
        if (matByName.mat_barista_metal) matByName.mat_barista_metal.color.set(p.metal);
        if (matByName.mat_barista_hair) matByName.mat_barista_hair.color.set(p.hair);
        if (matByName.mat_barista_cap) matByName.mat_barista_cap.color.set(p.cap);
        if (matByName.mat_barista_towel) matByName.mat_barista_towel.color.set(p.towel);
        if (matByName.mat_barista_pin) {
            matByName.mat_barista_pin.color.set(acc);
            setDayEmissive(matByName.mat_barista_pin, acc, 0.20);
            setNightEmissive(matByName.mat_barista_pin, acc, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        buildWidth,
        chestRx: L.torsoW * 0.5,
        chestRz: L.torsoD * 0.5
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matPants);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('barista_torso', torsoSpec.makeTorsoGeo(), matShirt));
    trunk.torsoPivot.add(torsoMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.078 * S, 0.012 * S], [0.072 * S, 0.042 * S], [0.060 * S, 0.044 * S], [0, 0.044 * S]
    ], 16);
    const collarMesh = makeMesh('shirt_collar', collarGeo, matShirt);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const bowAnchor = torsoSpec.evalSurfaceAt(L.torsoH * 0.90, 0, 0.008 * S);
    const bowKnotGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.018 * S, 0.006 * S, 2, 2.4);
    const bowKnot = makeMesh('neck_bow_knot', bowKnotGeo, matApron);
    bowKnot.position.set(bowAnchor[0], trunk.toUpperTorsoY(bowAnchor[1]), bowAnchor[2] + 0.004 * S);
    trunk.upperTorsoHost.add(bowKnot);
    bowKnotGeo.dispose();

    for (const sgn of [-1, 1]) {
        const wingGeo = makeRoundedBox(0.044 * S, 0.028 * S, 0.014 * S, 0.006 * S, 2, 2.4, 0.85);
        const wing = makeMesh(`neck_bow_${sgn > 0 ? 'l' : 'r'}`, wingGeo, matApron);
        wing.position.set(bowAnchor[0] + sgn * 0.028 * S, trunk.toUpperTorsoY(bowAnchor[1]), bowAnchor[2] + 0.002 * S);
        wing.rotation.set(0, -sgn * 0.18, sgn * 0.12);
        trunk.upperTorsoHost.add(wing);
        wingGeo.dispose();
    }

    const apronTopY = apronStyle === 'bib_apron' ? L.torsoH * 0.82 : L.torsoH * 0.34;
    const apronGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, apronTopY, {
        clearance: 0.014 * S,
        thickness: 0.014 * S,
        hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('barista_apron', apronGeo, matApron)));
    apronGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.105 * S, 0.155 * S, {
        overOuterGarment: true,
        thickness: 0.014 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('barista_apron_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const backBowPos = torsoSpec.evalOuterSurfaceAt(0.13 * S, Math.PI, 0.004 * S);
    const backKnotGeo = makeRoundedBox(0.036 * S, 0.032 * S, 0.024 * S, 0.009 * S, 2, 2.4);
    const backKnot = makeMesh('apron_back_bow_knot', backKnotGeo, matApron);
    backKnot.position.set(backBowPos[0], backBowPos[1], backBowPos[2]);
    trunk.torsoPivot.add(backKnot);
    backKnotGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tiePts = [
            [backBowPos[0] + sgn * 0.012 * S, backBowPos[1], backBowPos[2]],
            [backBowPos[0] + sgn * 0.038 * S, backBowPos[1] - 0.055 * S, backBowPos[2] - 0.014 * S],
            [backBowPos[0] + sgn * 0.052 * S, backBowPos[1] - 0.125 * S, backBowPos[2] - 0.022 * S]
        ];
        const tieGeo = makeTaperedTube(tiePts, [0.012 * S, 0.015 * S, 0.018 * S], 10, 6, {
            profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, -1]
        });
        trunk.torsoPivot.add(makeMesh(`apron_back_tie_${sgn > 0 ? 'l' : 'r'}`, tieGeo, matApron));
        tieGeo.dispose();
    }

    if (apronStyle === 'bib_apron') {
        const backCenter = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.56, Math.PI, 0.010 * S);
        const backRingGeo = new THREE.TorusGeometry(0.022 * S, 0.005 * S, 8, 16);
        const backRing = makeMesh('apron_back_ring', backRingGeo, matMetal);
        backRing.position.set(backCenter[0], backCenter[1], backCenter[2]);
        trunk.torsoPivot.add(backRing);
        backRingGeo.dispose();

        for (const sgn of [-1, 1]) {
            const frontAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.80, sgn * 0.36, 0.004 * S);
            const waistAnchor = torsoSpec.evalOuterSurfaceAt(0.14 * S, Math.PI - sgn * 0.52, 0.006 * S);
            const strapGeo = makeTorsoConformedStrap(torsoSpec, frontAnchor, waistAnchor, {
                mode: 'over_shoulder',
                inBackMountSpace: false,
                clearance: 0.012 * S,
                strapWidth: 0.024 * S,
                strapThick: 0.008 * S
            });
            trunk.torsoPivot.add(makeMesh(`apron_strap_${sgn > 0 ? 'l' : 'r'}`, strapGeo, matLeather));
            strapGeo.dispose();

            const clipGeo = makeRoundedBox(0.024 * S, 0.026 * S, 0.014 * S, 0.005 * S, 2, 2.4);
            const clip = makeMesh(`apron_bib_clip_${sgn > 0 ? 'l' : 'r'}`, clipGeo, matMetal);
            clip.position.set(frontAnchor[0], frontAnchor[1], frontAnchor[2] + 0.004 * S);
            trunk.torsoPivot.add(clip);
            clipGeo.dispose();
        }
    } else {
        for (const [idx, yFrac] of [0.48, 0.62, 0.76].entries()) {
            const bPos = torsoSpec.evalSurfaceAt(L.torsoH * yFrac, 0, 0.006 * S);
            const rButton = 0.009 * S;
            const btnGeo = new THREE.CylinderGeometry(rButton, rButton, 0.008 * S, 10);
            btnGeo.rotateX(Math.PI * 0.5);
            const btn = makeMesh(`shirt_button_${idx + 1}`, btnGeo, matMetal, false);
            btn.position.set(bPos[0], trunk.toUpperTorsoY(bPos[1]), bPos[2]);
            trunk.upperTorsoHost.add(btn);
            btnGeo.dispose();
        }
        const claspPos = torsoSpec.evalOuterSurfaceAt(0.13 * S, 0, 0.004 * S);
        const claspGeo = makeRoundedBox(0.044 * S, 0.034 * S, 0.018 * S, 0.006 * S, 2, 2.4);
        const clasp = makeMesh('apron_belt_clasp', claspGeo, matMetal);
        clasp.position.set(claspPos[0], claspPos[1], claspPos[2]);
        trunk.torsoPivot.add(clasp);
        claspGeo.dispose();
    }

    const pocketY = apronStyle === 'bib_apron' ? L.torsoH * 0.56 : 0.065 * S;
    const pocketPos = torsoSpec.evalOuterSurfaceAt(pocketY, 0.34, 0.004 * S);
    const pocketGeo = makeRoundedBox(0.092 * S, 0.088 * S, 0.022 * S, 0.009 * S, 2, 2.4);
    const pocketMesh = markNamedPart(makeMesh('apron_pocket', pocketGeo, matLeather));
    pocketMesh.position.set(pocketPos[0], pocketPos[1], pocketPos[2]);
    pocketMesh.rotation.y = 0.28;
    trunk.torsoPivot.add(pocketMesh);
    pocketGeo.dispose();

    mountSurfaceDecal('barista_badge_decal', pocketMesh, matBadge, [0.066 * S, 0.066 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const penGeo = makeLatheProfile([
        [0, 0], [0.005 * S, 0], [0.006 * S, 0.068 * S], [0.004 * S, 0.082 * S], [0, 0.082 * S]
    ], 8);
    const penMesh = makeMesh('pocket_thermometer', penGeo, matMetal, false);
    penMesh.position.set(pocketPos[0] - 0.022 * S, pocketPos[1] + 0.024 * S, pocketPos[2] + 0.006 * S);
    penMesh.rotation.z = 0.16;
    trunk.torsoPivot.add(penMesh);
    penGeo.dispose();

    const pinPos = torsoSpec.evalOuterSurfaceAt(apronStyle === 'bib_apron' ? L.torsoH * 0.68 : L.torsoH * 0.64, -0.44, 0.005 * S);
    const pinGeo = new THREE.CylinderGeometry(0.017 * S, 0.017 * S, 0.010 * S, 14);
    pinGeo.rotateX(Math.PI * 0.5);
    const pinMesh = makeMesh('barista_enamel_pin', pinGeo, matPin, false);
    pinMesh.position.set(pinPos[0], pinPos[1], pinPos[2]);
    pinMesh.rotation.y = -0.38;
    trunk.torsoPivot.add(pinMesh);
    pinGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, Math.PI * 0.48, 0.008 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.105 * S, 0.082 * S, 0.014 * S, 2, 2.4);
    const hipPouch = markNamedPart(makeMesh('hip_pouch_l', pouchGeo, matLeather));
    hipPouch.position.set(pouchPos[0], pouchPos[1] - 0.025 * S, pouchPos[2]);
    trunk.torsoPivot.add(hipPouch);
    pouchGeo.dispose();

    const flapGeo = makeRoundedBox(0.062 * S, 0.038 * S, 0.086 * S, 0.010 * S, 2, 2.4);
    const pouchFlap = makeMesh('hip_pouch_flap_l', flapGeo, matLeather);
    pouchFlap.position.set(pouchPos[0] + 0.004 * S, pouchPos[1] + 0.016 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchFlap);
    flapGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.008 * S, 8, 8);
    const pouchStud = makeMesh('hip_pouch_stud_l', studGeo, matMetal, false);
    pouchStud.position.set(pouchPos[0] + 0.034 * S, pouchPos[1] + 0.006 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchStud);
    studGeo.dispose();

    const towelPos = torsoSpec.evalOuterSurfaceAt(0.11 * S, -Math.PI * 0.48, 0.006 * S);
    const loopGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 8, 14);
    loopGeo.rotateY(Math.PI * 0.5);
    const towelLoop = makeMesh('towel_loop_r', loopGeo, matMetal);
    towelLoop.position.set(towelPos[0] - 0.006 * S, towelPos[1], towelPos[2]);
    trunk.torsoPivot.add(towelLoop);
    loopGeo.dispose();

    const towelGeo = makeRoundedBox(0.032 * S, 0.165 * S, 0.072 * S, 0.011 * S, 2, 2.3, 1.18);
    const towelMesh = markNamedPart(makeMesh('barista_towel_r', towelGeo, matTowel));
    towelMesh.position.set(towelPos[0] - 0.018 * S, towelPos[1] - 0.084 * S, towelPos[2] - 0.006 * S);
    towelMesh.rotation.z = -0.10;
    trunk.torsoPivot.add(towelMesh);
    towelGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('barista_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye,
            irisColor: pal.hair,
            pupilShape: 'round',
            highlightStyle: 'anime_dual',
            showLash: true,
            showEyelid: true,
            eyelidColor: pal.skin,
            skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot,
            azimuthDeg: sgn * 22,
            elevationDeg: -4,
            normalOffset: -rEye * 0.22
        });

        const blushGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
        blushGeo.scale(1.35, 0.65, 0.35);
        const blush = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, {
            parent: trunk.headPivot,
            azimuthDeg: sgn * 30,
            elevationDeg: -14,
            normalOffset: -0.002 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle,
        mouthStyle: roleProfile.mouthStyle
    });

    const glassesGroup = makeGroup('barista_glasses');
    glassesGroup.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(glassesGroup);

    const rLens = 0.052 * S;
    const eyePtL = evalVinylHeadPoint(L.headH, 22, -4, 0.024 * S);
    const eyePtR = evalVinylHeadPoint(L.headH, -22, -4, 0.024 * S);
    const bridgePtL = [eyePtL[0] - rLens * 0.88, eyePtL[1] + 0.004 * S, eyePtL[2]];
    const bridgePtR = [eyePtR[0] + rLens * 0.88, eyePtR[1] + 0.004 * S, eyePtR[2]];

    for (const [side, sgn, pt] of [['l', 1, eyePtL], ['r', -1, eyePtR]]) {
        const rimGeo = new THREE.TorusGeometry(rLens, 0.0048 * S, 8, 20);
        const rim = makeMesh(`glasses_rim_${side}`, rimGeo, matMetal, false);
        rim.position.set(pt[0], pt[1], pt[2]);
        rim.rotation.y = sgn * 0.22;
        glassesGroup.add(rim);
        rimGeo.dispose();

        const lensGeo = new THREE.CylinderGeometry(rLens * 0.94, rLens * 0.94, 0.004 * S, 18);
        lensGeo.rotateX(Math.PI * 0.5);
        const lens = makeMesh(`glasses_lens_${side}`, lensGeo, matGlass, false);
        lens.position.set(pt[0], pt[1], pt[2]);
        lens.rotation.y = sgn * 0.22;
        glassesGroup.add(lens);
        lensGeo.dispose();

        const templeStart = [pt[0] + sgn * rLens * 0.92, pt[1] + 0.006 * S, pt[2] - 0.008 * S];
        const earMid = evalVinylHeadPoint(L.headH, sgn * 84, -2, 0.016 * S);
        const earBack = evalVinylHeadPoint(L.headH, sgn * 100, -10, 0.010 * S);
        const templeGeo = makeTaperedTube([templeStart, earMid, earBack], [0.0042 * S, 0.0042 * S, 0.0036 * S], 10, 6);
        glassesGroup.add(makeMesh(`glasses_temple_${side}`, templeGeo, matMetal, false));
        templeGeo.dispose();
    }
    makeStrutBetween('glasses_bridge', bridgePtL, bridgePtR, 0.0042 * S, matMetal, {
        embed: 0.002 * S, radialSeg: 8, shadow: false, parent: glassesGroup
    });

    const hair = buildStylizedHairstyle(
        L.headH,
        headgearStyle === 'none' ? 'knight_parted' : 'short_crop',
        matHair,
        { hasAhoge: headgearStyle === 'none', underHelmet: headgearStyle !== 'none' }
    );
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'flat_cap') {
        const capGroup = makeGroup('barista_flat_cap');
        capGroup.position.set(0, L.headH * 0.80, 0.012 * S);
        capGroup.rotation.set(0.06, 0, -0.07);
        trunk.headPivot.add(capGroup);

        const crownGeo = makeSmoothBlob(0.185 * S, {
            wSeg: 18, hSeg: 12, amp: 0.012, freq: 2.0, scaleX: 1.18, scaleY: 0.46, scaleZ: 1.24, seed: 11
        });
        const crown = markNamedPart(makeMesh('flat_cap_crown', crownGeo, matCap));
        crown.position.set(0, 0.025 * S, 0.012 * S);
        capGroup.add(crown);
        crownGeo.dispose();

        const bandGeo = new THREE.TorusGeometry(0.196 * S, 0.016 * S, 8, 22);
        bandGeo.rotateX(Math.PI * 0.5);
        bandGeo.scale(1.06, 1.0, 1.02);
        const band = makeMesh('flat_cap_band', bandGeo, matLeather);
        band.position.set(0, -0.010 * S, -0.006 * S);
        capGroup.add(band);
        bandGeo.dispose();

        const brimPts = [
            [-0.14 * S, 0], [-0.12 * S, 0.08 * S], [-0.06 * S, 0.135 * S],
            [0.06 * S, 0.135 * S], [0.12 * S, 0.08 * S], [0.14 * S, 0]
        ];
        const brimGeo = makeBeveledExtrude(brimPts, 0.014 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.025 * S });
        const brim = makeMesh('flat_cap_brim', brimGeo, matCap);
        brim.position.set(0, -0.014 * S, 0.145 * S);
        brim.rotation.x = 0.16;
        capGroup.add(brim);
        brimGeo.dispose();

        const topBtnGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
        topBtnGeo.scale(1.0, 0.55, 1.0);
        const topBtn = makeMesh('flat_cap_button', topBtnGeo, matMetal, false);
        topBtn.position.set(0, 0.106 * S, 0.008 * S);
        capGroup.add(topBtn);
        topBtnGeo.dispose();
    } else if (headgearStyle === 'knit_beanie') {
        const beanieGroup = makeGroup('barista_knit_beanie');
        beanieGroup.position.set(0, L.headH * 0.78, -0.008 * S);
        beanieGroup.rotation.set(-0.14, 0, 0.06);
        trunk.headPivot.add(beanieGroup);

        const domeGeo = makeLatheProfile([
            [0, 0], [0.195 * S, 0], [0.205 * S, 0.065 * S],
            [0.175 * S, 0.145 * S], [0.105 * S, 0.195 * S], [0, 0.212 * S]
        ], 20, [1.06, 1.0, 1.04]);
        const dome = markNamedPart(makeMesh('knit_beanie_dome', domeGeo, matCap));
        dome.position.set(0, -0.015 * S, 0);
        beanieGroup.add(dome);
        domeGeo.dispose();

        const cuffGeo = new THREE.TorusGeometry(0.202 * S, 0.032 * S, 10, 22);
        cuffGeo.rotateX(Math.PI * 0.5);
        cuffGeo.scale(1.06, 1.22, 1.04);
        const cuff = makeMesh('knit_beanie_cuff', cuffGeo, matCap);
        cuff.position.set(0, 0.006 * S, 0);
        beanieGroup.add(cuff);
        cuffGeo.dispose();

        const tagGeo = makeRoundedBox(0.042 * S, 0.024 * S, 0.012 * S, 0.004 * S, 2, 2.4);
        const tag = makeMesh('knit_beanie_tag', tagGeo, matLeather, false);
        tag.position.set(0.115 * S, 0.006 * S, 0.192 * S);
        tag.rotation.y = 0.52;
        beanieGroup.add(tag);
        tagGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen,
            lowerLen: L.lowerArmLen,
            rTop: 0.056 * S,
            rJoint: 0.046 * S,
            rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20,
            lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`,
            lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.0, yEndFrac: 0.86,
            clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.012 * S
        });
        arm.upperAttachFrame.add(makeMesh(`shirt_sleeve_${side}`, sleeveGeo, matShirt));
        sleeveGeo.dispose();

        const rollGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.72, yEndFrac: 0.94,
            clearance: 0.022 * S, flareTop: 0.006 * S, flareBot: 0.006 * S
        });
        arm.upperAttachFrame.add(makeMesh(`sleeve_roll_${side}`, rollGeo, matShirt));
        rollGeo.dispose();

        if (side === 'l') {
            const bandGeo = makeConformedLimbCuff(arm, {
                segment: 'lower', yStartFrac: 0.68, yEndFrac: 0.84,
                clearance: 0.009 * S, flareTop: 0.002 * S, flareBot: 0.002 * S
            });
            arm.lowerAttachFrame.add(makeMesh('watch_band_l', bandGeo, matLeather));
            bandGeo.dispose();

            const faceGeo = new THREE.CylinderGeometry(0.019 * S, 0.019 * S, 0.010 * S, 14);
            faceGeo.rotateZ(Math.PI * 0.5);
            const watchFace = makeMesh('watch_face_l', faceGeo, matMetal, false);
            watchFace.position.set(0.044 * S, -L.lowerArmLen * 0.76, 0);
            arm.lowerAttachFrame.add(watchFace);
            faceGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen,
            endRestRot: arm.endRestRot,
            scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matPants, {
            upperLen: L.upperLegLen,
            lowerLen: L.lowerLegLen,
            rTop: 0.068 * S,
            rJoint: 0.056 * S,
            rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0],
            isLeg: true,
            profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`,
            lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.54, yEndFrac: 0.70,
            clearance: 0.012 * S, flareTop: 0.004 * S, flareBot: 0.006 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`pant_cuff_${side}`, cuffGeo, matPants));
        cuffGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather,
            sole: matHair,
            hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: 1, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.52, 0.06 * S, 0], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small', 'tool']
    });

    addAutoCollider(animGroup, { name: 'col_barista_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.upperLegLen + L.lowerLegLen + L.soleH).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        }
    });
}