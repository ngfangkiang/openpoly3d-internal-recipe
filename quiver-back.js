// Asset: quiver_back | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Ranger back-mounted leather quiver with torso-conformed cross-chest strap, hinged side pouch, firefly charm, and micro-tilted arrow bundle.
// Coordinates: attach-point locked at [0,0,0]; mounting face at z = 0 (-Z toward back), outer face +Z; local +X = character anatomical Right.

export const meta = {
    id: 'quiver_back',
    name: 'Ranger Back Quiver',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'arrow_draw', 'openable_pouch'],
    sceneTags: ['quiver', 'ammo_quiver', 'ranger', 'archer', 'wearable', 'back_mount', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_leather', options: ['ranger_leather', 'elven_sylvan', 'shadow_assassin'] },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        arrowCount: { type: 'number', group: 'structure', default: 7, min: 3, max: 11, step: 2 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasCharmLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger Standard', values: { colorway: 'ranger_leather', strapMode: 'worn', arrowCount: 7, openAmount: 0.0, hasCharmLantern: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Tucked', values: { colorway: 'ranger_leather', strapMode: 'tucked', arrowCount: 3, openAmount: 0.0, hasCharmLantern: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elven Full Quiver', values: { colorway: 'elven_sylvan', strapMode: 'worn', arrowCount: 11, openAmount: 0.2, hasCharmLantern: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shadow Open', values: { colorway: 'shadow_assassin', strapMode: 'worn', arrowCount: 7, openAmount: 0.8, hasCharmLantern: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Sylvan Stowed', values: { colorway: 'elven_sylvan', strapMode: 'tucked', arrowCount: 9, openAmount: 0.4, hasCharmLantern: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'recurve_hunting_bow', 'feathered_arrow_bundle', 'ranger_leaf_cloak'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeTaperedTube, makeFeatherGeo, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_leather', 'elven_sylvan', 'shadow_assassin'], 'ranger_leather');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const arrowCount = clampInt(options.arrowCount, 3, 11, 7);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasCharmLantern = options.hasCharmLantern !== undefined ? Boolean(options.hasCharmLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, arrowCount, openAmount, hasCharmLantern, nightMode, scale: S });

    const PALETTES = {
        ranger_leather: {
            leather: '#6E4726', trim: '#4A2F1A', hardware: '#D4A24C',
            wood: '#9C6B3F', fletch: '#3B8C5A', cock: '#FFF6E5', glow: '#FF9E2C', crestBg: '#3D2716'
        },
        elven_sylvan: {
            leather: '#2E6F40', trim: '#7A5B36', hardware: '#B8C4D0',
            wood: '#C8A46E', fletch: '#FFF6E5', cock: '#2F6FD6', glow: '#00E5FF', crestBg: '#1D4A2B'
        },
        shadow_assassin: {
            leather: '#343A42', trim: '#23272D', hardware: '#8F7346',
            wood: '#525964', fletch: '#C93B4B', cock: '#3A414A', glow: '#FF3B6B', crestBg: '#1F2329'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_leather;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('ammo_quiver', {
        pauldronsTier: roleProfile.recommendedPauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const L = strictLayout({
        S,
        mountZ: Math.max(0.022 * S, (clr.backClearZ || 0.028) * S),
        quiverH: 0.54 * S,
        rQuiverTop: 0.064 * S,
        rQuiverMid: 0.056 * S,
        rQuiverBot: 0.044 * S,
        tiltZRad: -0.34,
        tiltXRad: 0.04,
        quiverCenterZ: 0.082 * S,
        pouchW: 0.088 * S,
        pouchH: 0.098 * S,
        pouchD: 0.056 * S,
        arrowLen: 0.24 * S,
        rShaft: 0.0055 * S
    });

    const matLeather = makeMat('mat_quiver_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_quiver_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.68, metalness: 0.04, microKind: 'leather'
    });
    const matHardware = makeMat('mat_quiver_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matWood = makeMat('mat_arrow_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matFletch = makeMat('mat_fletch_main', 'cloth_accent', {
        color: pal.fletch, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCock = makeMat('mat_fletch_cock', 'cloth_accent', {
        color: pal.cock, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matParchment = makeMat('mat_pouch_scroll', 'cloth_accent', {
        color: '#E8D8B8', roughness: 0.86, metalness: 0.02
    });
    const matGlass = makeMat('mat_charm_glass', 'glass_clear', {
        color: '#DDF2FF', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.44, depthWrite: false
    });
    const matGlow = makeMat('mat_charm_core', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.10,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.5 : 0.26,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.26,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    const decalCrest = makeCanvasDecal('decal_ranger_crest', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = pal.crestBg;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.hardware;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = pal.fletch;
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.22, cy + h * 0.20);
        ctx.lineTo(cx + w * 0.22, cy - h * 0.20);
        ctx.stroke();
        ctx.fillStyle = pal.hardware;
        ctx.beginPath();
        ctx.moveTo(cx + w * 0.26, cy - h * 0.24);
        ctx.lineTo(cx + w * 0.11, cy - h * 0.20);
        ctx.lineTo(cx + w * 0.20, cy - h * 0.10);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.24);
        ctx.quadraticCurveTo(cx - w * 0.20, cy - h * 0.02, cx - w * 0.06, cy + h * 0.22);
        ctx.quadraticCurveTo(cx + w * 0.14, cy + h * 0.04, cx, cy - h * 0.24);
        ctx.fillStyle = pal.cock;
        ctx.globalAlpha = 0.85;
        ctx.fill();
        ctx.globalAlpha = 1.0;
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_leather;
        if (matByName.mat_quiver_leather) matByName.mat_quiver_leather.color.set(p.leather);
        if (matByName.mat_quiver_trim) matByName.mat_quiver_trim.color.set(p.trim);
        if (matByName.mat_quiver_hardware) matByName.mat_quiver_hardware.color.set(p.hardware);
        if (matByName.mat_arrow_wood) matByName.mat_arrow_wood.color.set(p.wood);
        if (matByName.mat_fletch_main) matByName.mat_fletch_main.color.set(p.fletch);
        if (matByName.mat_fletch_cock) matByName.mat_fletch_cock.color.set(p.cock);
        if (matByName.mat_charm_core) {
            matByName.mat_charm_core.color.set(p.glow);
            setDayEmissive(matByName.mat_charm_core, p.glow, 0.26);
            setNightEmissive(matByName.mat_charm_core, p.glow, 1.5);
        }
    });

    // ---- 1. Back-Mount Harness Plate & Torso-Conformed Cross-Chest Strap (on animGroup) ----
    const mountPlate = markNamedPart(makeMesh('quiver_mount_plate', makeRoundedBox(0.18 * S, 0.30 * S, 0.022 * S, 0.008 * S, 2, 2.4), matTrim));
    mountPlate.position.set(0, -0.02 * S, 0.011 * S);
    animGroup.add(mountPlate);

    const mountBracketTop = makeMesh('mount_bracket_top', makeRoundedBox(0.056 * S, 0.040 * S, 0.028 * S, 0.008 * S, 2, 2.4), matHardware);
    mountBracketTop.position.set(0.068 * S, 0.095 * S, 0.018 * S);
    const mountBracketBot = makeMesh('mount_bracket_bot', makeRoundedBox(0.056 * S, 0.040 * S, 0.028 * S, 0.008 * S, 2, 2.4), matHardware);
    mountBracketBot.position.set(-0.068 * S, -0.135 * S, 0.018 * S);
    animGroup.add(mountBracketTop, mountBracketBot);

    for (const [idx, yPos] of [0.06 * S, -0.10 * S].entries()) {
        const keeper = makeMesh(`mount_keeper_${idx}`, makeRoundedBox(0.205 * S, 0.032 * S, 0.026 * S, 0.007 * S, 2, 2.3), matLeather);
        keeper.position.set(0, yPos, 0.015 * S);
        animGroup.add(keeper);
    }

    if (strapMode === 'worn') {
        const startAnchor = [0.068 * S, 0.095 * S, 0.018 * S];
        const endAnchor = [-0.068 * S, -0.135 * S, 0.018 * S];
        const strapGeo = makeTorsoConformedStrap(clr, startAnchor, endAnchor, {
            mode: 'cross_chest',
            strapWidth: 0.042 * S,
            strapThick: 0.011 * S,
            inBackMountSpace: true,
            zeroOrigin: false
        });
        const chestStrap = markNamedPart(makeMesh('cross_chest_strap', strapGeo, matTrim));
        animGroup.add(chestStrap);

        const chestBuckle = makeMesh('harness_anchor_buckle', makeRoundedBox(0.052 * S, 0.044 * S, 0.020 * S, 0.006 * S, 2, 2.3), matHardware);
        chestBuckle.position.set(0.068 * S, 0.095 * S, 0.028 * S);
        animGroup.add(chestBuckle);
    } else {
        for (const [idx, pt] of [[0.068 * S, 0.095 * S], [-0.068 * S, -0.135 * S]].entries()) {
            const loop = makeMesh(`tucked_strap_loop_${idx}`, makeRoundedBox(0.044 * S, 0.062 * S, 0.024 * S, 0.008 * S, 2, 2.4), matLeather);
            loop.position.set(pt[0], pt[1], 0.024 * S);
            animGroup.add(loop);
        }
    }

    // ---- 2. Articulated Pack Sway Pivot & Tilted Quiver Body ----
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, 0.08 * S, L.mountZ], {
        role: 'pack_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const suspendTop = makeStrutBetween('suspend_strap_top', [0.060 * S, 0.015 * S, -0.012 * S], [0.042 * S, 0.020 * S, 0.060 * S], 0.013 * S, matTrim, { embed: 0.012 * S, parent: packSwayPivot });
    const suspendBot = makeStrutBetween('suspend_strap_bot', [-0.060 * S, -0.210 * S, -0.012 * S], [-0.045 * S, -0.205 * S, 0.058 * S], 0.013 * S, matTrim, { embed: 0.012 * S, parent: packSwayPivot });
    if (suspendTop && suspendBot) {
        suspendTop.castShadow = true;
        suspendBot.castShadow = true;
    }

    const quiverOffset = makeOffsetGroup(packSwayPivot, 'quiver_tilt_offset', {
        rot: [L.tiltXRad, 0, L.tiltZRad],
        pos: [0, -0.10 * S, L.quiverCenterZ]
    });

    const halfH = L.quiverH * 0.5;
    const bodyProfile = [
        [0, -halfH],
        [L.rQuiverBot * 0.82, -halfH],
        [L.rQuiverBot, -halfH + 0.03 * S],
        [L.rQuiverMid * 0.94, -halfH * 0.35],
        [L.rQuiverMid, 0.0],
        [L.rQuiverTop * 0.96, halfH * 0.65],
        [L.rQuiverTop * 1.04, halfH - 0.025 * S],
        [L.rQuiverTop * 1.06, halfH],
        [L.rQuiverTop * 0.84, halfH],
        [L.rQuiverTop * 0.78, halfH - 0.11 * S],
        [0, halfH - 0.11 * S]
    ];
    const quiverBody = markNamedPart(makeMesh('quiver_body', makeLatheProfile(bodyProfile, 22, [1.06, 1.0, 0.92]), matLeather));
    quiverOffset.add(quiverBody);

    // Sculpted brass bottom chape
    const chapeProfile = [
        [0, -halfH - 0.034 * S],
        [0.014 * S, -halfH - 0.028 * S],
        [0.024 * S, -halfH - 0.010 * S],
        [L.rQuiverBot * 1.12, -halfH + 0.028 * S],
        [L.rQuiverBot * 1.16, -halfH + 0.105 * S],
        [L.rQuiverBot * 1.02, -halfH + 0.115 * S],
        [0, -halfH + 0.115 * S]
    ];
    const quiverChape = markNamedPart(makeMesh('quiver_chape', makeLatheProfile(chapeProfile, 20, [1.06, 1.0, 0.92]), matHardware));
    quiverOffset.add(quiverChape);

    // Flared decorative leather mouth cuff
    const cuffProfile = [
        [0, halfH - 0.088 * S],
        [L.rQuiverTop * 1.06, halfH - 0.088 * S],
        [L.rQuiverTop * 1.18, halfH - 0.050 * S],
        [L.rQuiverTop * 1.24, halfH - 0.008 * S],
        [L.rQuiverTop * 1.14, halfH + 0.008 * S],
        [L.rQuiverTop * 0.92, halfH + 0.006 * S],
        [L.rQuiverTop * 0.88, halfH - 0.016 * S],
        [0, halfH - 0.016 * S]
    ];
    const mouthCuff = markNamedPart(makeMesh('quiver_mouth_cuff', makeLatheProfile(cuffProfile, 22, [1.06, 1.0, 0.92]), matTrim));
    quiverOffset.add(mouthCuff);

    // Two riveted structural cinch bands + front buckles + rivets (front and back-3/4 detail)
    const bandSpecs = [
        { name: 'upper', y: halfH * 0.36, rBand: L.rQuiverMid * 1.12 },
        { name: 'lower', y: -halfH * 0.38, rBand: L.rQuiverBot * 1.18 }
    ];
    for (const b of bandSpecs) {
        const bProf = [
            [0, b.y - 0.022 * S],
            [b.rBand, b.y - 0.022 * S],
            [b.rBand + 0.006 * S, b.y - 0.014 * S],
            [b.rBand + 0.006 * S, b.y + 0.014 * S],
            [b.rBand, b.y + 0.022 * S],
            [0, b.y + 0.022 * S]
        ];
        const bandMesh = markNamedPart(makeMesh(`quiver_band_${b.name}`, makeLatheProfile(bProf, 20, [1.06, 1.0, 0.92]), matTrim));
        quiverOffset.add(bandMesh);

        const buckle = makeMesh(`band_buckle_${b.name}`, makeRoundedBox(0.038 * S, 0.044 * S, 0.018 * S, 0.005 * S, 2, 2.3), matHardware);
        buckle.position.set(0, b.y, b.rBand * 0.92 + 0.004 * S);
        quiverOffset.add(buckle);

        for (let rIdx = 0; rIdx < 4; rIdx++) {
            const ang = (rIdx / 4) * Math.PI * 2 + Math.PI * 0.25;
            const rivet = makeMesh(`band_rivet_${b.name}_${rIdx}`, new THREE.SphereGeometry(0.0075 * S, 8, 6), matHardware);
            rivet.position.set(Math.cos(ang) * (b.rBand * 1.06 + 0.003 * S), b.y, Math.sin(ang) * (b.rBand * 0.92 + 0.003 * S));
            quiverOffset.add(rivet);
        }
    }

    // Outer spine welt + heraldic crest medallion with circular decal
    const spineWelt = makeMesh('quiver_spine_welt', makeRoundedBox(0.022 * S, L.quiverH * 0.62, 0.018 * S, 0.006 * S, 2, 2.4), matTrim);
    spineWelt.position.set(0, -0.01 * S, L.rQuiverMid * 0.92 + 0.002 * S);
    quiverOffset.add(spineWelt);

    const crestPlate = markNamedPart(makeMesh('quiver_crest_plate', makeLatheProfile([
        [0, -0.010 * S],
        [0.036 * S, -0.010 * S],
        [0.042 * S, 0.002 * S],
        [0.038 * S, 0.010 * S],
        [0, 0.010 * S]
    ], 20), matHardware));
    crestPlate.rotation.x = Math.PI * 0.5;
    crestPlate.position.set(0, 0.0, L.rQuiverMid * 0.92 + 0.010 * S);
    quiverOffset.add(crestPlate);

    const crestBadgeHost = makeMesh('quiver_crest_disc', makeRoundedBox(0.068 * S, 0.068 * S, 0.008 * S, 0.003 * S, 2, 2.2), matTrim);
    crestBadgeHost.position.set(0, 0.0, L.rQuiverMid * 0.92 + 0.018 * S);
    quiverOffset.add(crestBadgeHost);
    mountSurfaceDecal('decal_crest_badge', crestBadgeHost, decalCrest, [0.060 * S, 0.060 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: quiverOffset
    });

    // ---- 3. Articulated Side Utility Pouch with Hinged Flap (flap_lid_pivot) ----
    const pouchGroup = makeGroup('side_pouch_group');
    pouchGroup.position.set(L.rQuiverMid * 1.06 + L.pouchW * 0.28, -0.045 * S, 0.022 * S);
    pouchGroup.rotation.set(0, 0.42, 0);
    quiverOffset.add(pouchGroup);

    const pouchBody = markNamedPart(makeMesh('side_pouch_body', makeRecessedPanel(L.pouchW, L.pouchH, L.pouchD, 0.010 * S, 0.038 * S, 0.006 * S, { upAxis: '+y' }), matLeather));
    pouchGroup.add(pouchBody);

    const pouchScroll = makeMesh('pouch_scroll_roll', new THREE.CylinderGeometry(0.014 * S, 0.014 * S, L.pouchW * 0.68, 10), matParchment);
    pouchScroll.rotation.z = Math.PI * 0.5;
    pouchScroll.position.set(0, L.pouchH * 0.28, 0);
    pouchGroup.add(pouchScroll);

    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', pouchGroup, [0, L.pouchH * 0.50, -L.pouchD * 0.42], {
        role: 'pouch_flap', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-110, 0] }, defaultOpenRatio: openAmount
    }));
    const flapLidOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', {
        rot: [-openAmount * 1.48, 0, 0],
        pos: [0, 0, 0]
    });

    const flapTop = makeMesh('pouch_flap_top', makeRoundedBox(L.pouchW * 1.04, 0.014 * S, L.pouchD * 1.04, 0.005 * S, 2, 2.3), matTrim);
    flapTop.position.set(0, 0.004 * S, L.pouchD * 0.46);
    const flapFront = makeMesh('pouch_flap_front', makeRoundedBox(L.pouchW * 0.96, 0.046 * S, 0.014 * S, 0.005 * S, 2, 2.4), matTrim);
    flapFront.position.set(0, -0.020 * S, L.pouchD * 0.94);
    const flapClasp = makeMesh('pouch_flap_clasp', makeRoundedBox(0.024 * S, 0.028 * S, 0.014 * S, 0.004 * S, 2, 2.2), matHardware);
    flapClasp.position.set(0, -0.028 * S, L.pouchD * 1.02);
    flapLidOffset.add(flapTop, flapFront, flapClasp);

    // ---- 4. Asymmetric Narrative Props (Firefly Charm Lantern + Spare Bowstring Coil) ----
    if (hasCharmLantern) {
        const charmAnchor = makeGroup('charm_lantern_group');
        charmAnchor.position.set(-(L.rQuiverMid * 1.08 + 0.024 * S), 0.045 * S, 0.018 * S);
        charmAnchor.rotation.set(0.08, 0, 0.16);
        quiverOffset.add(charmAnchor);

        const hangerLoop = makeMesh('charm_hanger_ring', new THREE.TorusGeometry(0.016 * S, 0.004 * S, 6, 12), matHardware);
        hangerLoop.position.set(0.008 * S, 0.046 * S, 0);
        const capTop = makeMesh('charm_cap_top', makeLatheProfile([
            [0, 0.020 * S], [0.022 * S, 0.020 * S], [0.016 * S, 0.036 * S], [0, 0.038 * S]
        ], 12), matHardware);
        const capBot = makeMesh('charm_cap_bot', makeLatheProfile([
            [0, -0.038 * S], [0.014 * S, -0.032 * S], [0.022 * S, -0.020 * S], [0, -0.020 * S]
        ], 12), matHardware);
        const charmGlass = makeMesh('charm_glass_vial', makeLatheProfile([
            [0, -0.022 * S], [0.020 * S, -0.020 * S], [0.024 * S, 0.0], [0.020 * S, 0.020 * S], [0, 0.022 * S]
        ], 14), matGlass, false);
        const charmCore = markNamedPart(makeMesh('charm_firefly_core', new THREE.OctahedronGeometry(0.013 * S, 1), matGlow, false));
        charmAnchor.add(hangerLoop, capTop, capBot, charmGlass, charmCore);
    }

    const bowstringCoil = makeMesh('spare_bowstring_coil', new THREE.TorusGeometry(0.028 * S, 0.0075 * S, 8, 16), matParchment);
    bowstringCoil.position.set(-(L.rQuiverBot * 1.15 + 0.014 * S), -halfH * 0.42, 0.016 * S);
    bowstringCoil.rotation.set(0.18, 1.15, 0.25);
    quiverOffset.add(bowstringCoil);

    // ---- 5. Articulated Arrow Bundle (arrow_bundle_pivot) ----
    const arrowBundlePivot = markNamedPart(mountPivotAtLocal('arrow_bundle_pivot', quiverOffset, [0, halfH - 0.055 * S, 0], {
        role: 'arrow_bundle', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-8, 8], z: [-8, 8] }
    }));

    const vaneGeo = makeFeatherGeo(0.088 * S, 0.024 * S, 0.004 * S, {
        segL: 4, ringPts: 4, droop: 0.004 * S, style: 'avian_organic'
    });
    const shaftGeo = new THREE.CylinderGeometry(L.rShaft, L.rShaft * 0.94, L.arrowLen, 6);
    const nockGeo = new THREE.CylinderGeometry(L.rShaft * 1.28, L.rShaft * 1.05, 0.016 * S, 6);
    const wrapGeo = new THREE.CylinderGeometry(L.rShaft * 1.24, L.rShaft * 1.24, 0.014 * S, 6);

    for (let i = 0; i < arrowCount; i++) {
        const isCenter = i === 0;
        const ringIdx = i - 1;
        const ringTotal = Math.max(1, arrowCount - 1);
        const ang = (ringIdx / ringTotal) * Math.PI * 2 + (rand() - 0.5) * 0.28;
        const radial = isCenter ? 0.004 * S : (0.018 + (i % 2) * 0.014) * S;
        const heightVar = (rand() - 0.5) * 0.036 * S + (isCenter ? 0.020 * S : 0);

        const arrowGrp = makeGroup(`arrow_unit_${i}`);
        arrowGrp.position.set(Math.cos(ang) * radial, 0.04 * S + heightVar, Math.sin(ang) * radial * 0.88);
        arrowGrp.rotation.set(
            Math.sin(ang) * (isCenter ? 0.02 : 0.075) + (rand() - 0.5) * 0.04,
            rand() * Math.PI * 2,
            -Math.cos(ang) * (isCenter ? 0.02 : 0.075) + (rand() - 0.5) * 0.04
        );
        arrowBundlePivot.add(arrowGrp);

        const shaft = makeMesh(`arrow_shaft_${i}`, shaftGeo, matWood);
        shaft.position.set(0, L.arrowLen * 0.5 - 0.06 * S, 0);
        const nock = makeMesh(`arrow_nock_${i}`, nockGeo, matHardware);
        nock.position.set(0, L.arrowLen - 0.056 * S, 0);
        const wrap = makeMesh(`arrow_wrap_${i}`, wrapGeo, matTrim);
        wrap.position.set(0, L.arrowLen - 0.165 * S, 0);
        arrowGrp.add(shaft, nock, wrap);

        for (let v = 0; v < 3; v++) {
            const vAng = (v / 3) * Math.PI * 2;
            const vane = makeMesh(`arrow_vane_${i}_${v}`, vaneGeo, v === 0 ? matCock : matFletch);
            vane.position.set(Math.cos(vAng) * L.rShaft * 0.75, L.arrowLen - 0.155 * S, Math.sin(vAng) * L.rShaft * 0.75);
            vane.rotation.set(-Math.PI * 0.5, vAng, 0);
            arrowGrp.add(vane);
        }
    }

    // ---- 6. Strongly-Bound Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'ammo_quiver' });
    addSocket('arrow_draw', quiverOffset, [0, halfH + 0.16 * S, 0], [0, 0, 0], { accepts: ['projectile'] });

    addCollider({
        name: 'col_mount_harness', type: 'box', parentNode: animGroup,
        center: [0, -0.02 * S, 0.015 * S], halfExtents: [0.11 * S, 0.16 * S, 0.025 * S], layer: 'equipment'
    });
    addCollider({
        name: 'col_quiver_body', type: 'capsule', parentNode: quiverOffset,
        center: [0, 0.06 * S, 0], radius: L.rQuiverTop * 1.45, height: L.quiverH + 0.24 * S, axis: 'y', layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}