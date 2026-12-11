// Asset: tactical_shorts | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'tactical_shorts',
    name: 'Tactical Cargo Shorts',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_waist', 'storage_pouch', 'modular_molle'],
    sceneTags: ['tactical', 'shorts', 'wearable', 'cargo', 'military', 'apparel'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_olive', options: ['ranger_olive', 'urban_stealth', 'desert_coyote'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.16, step: 0.04 },
        inseamRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasDropPouch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger Olive Tactical', values: { colorway: 'ranger_olive', fitClearance: 1.0, inseamRatio: 1.0, openAmount: 0.0, hasDropPouch: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stealth Light Cut', values: { colorway: 'urban_stealth', fitClearance: 0.92, inseamRatio: 0.8, openAmount: 0.0, hasDropPouch: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Coyote Heavy Cargo', values: { colorway: 'desert_coyote', fitClearance: 1.12, inseamRatio: 1.25, openAmount: 0.4, hasDropPouch: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Open Pockets', values: { colorway: 'urban_stealth', fitClearance: 1.04, inseamRatio: 1.05, openAmount: 0.8, hasDropPouch: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Recon Trim', values: { colorway: 'desert_coyote', fitClearance: 1.08, inseamRatio: 0.9, openAmount: 0.2, hasDropPouch: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_chest_rig', 'combat_utility_belt', 'recon_boonie_hat', 'tactical_combat_boots'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLoftSurface, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_olive', 'urban_stealth', 'desert_coyote'], 'ranger_olive');
    const fitClearance = clamp(options.fitClearance, 0.92, 1.16, 1.0);
    const inseamRatio = clamp(options.inseamRatio, 0.8, 1.25, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasDropPouch = options.hasDropPouch !== undefined ? Boolean(options.hasDropPouch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, inseamRatio, openAmount, hasDropPouch, nightMode, scale: S });

    const PALETTES = {
        ranger_olive: { fabric: '#4E5D47', trim: '#2E362B', hardware: '#B8A06A', polymer: '#25292E', liner: '#1E2226', beacon: '#00E5FF', patchBg: '#2A3327', patchInk: '#E5C675' },
        urban_stealth: { fabric: '#39404A', trim: '#22272E', hardware: '#9AA6B4', polymer: '#1B1E23', liner: '#16191D', beacon: '#00E5FF', patchBg: '#1F242B', patchInk: '#5CE1FF' },
        desert_coyote: { fabric: '#9E8562', trim: '#63513B', hardware: '#C49A52', polymer: '#362D23', liner: '#26201A', beacon: '#FF9E2C', patchBg: '#524230', patchInk: '#FFE4A8' }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_olive;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: 1
    });

    const hostHalfW = (clr.torsoHalfW || 0.165) * fitClearance;
    const hostHalfD = ((clr.torsoDepth || 0.24) * 0.5) * fitClearance;

    const L = strictLayout({
        S,
        waistTopY: 0.125 * S,
        pelvisBotY: -0.068 * S,
        waistRx: Math.max(0.165, hostHalfW) * S,
        waistRz: Math.max(0.118, hostHalfD) * S,
        hipRx: Math.max(0.184, hostHalfW * 1.11) * S,
        hipRz: Math.max(0.132, hostHalfD * 1.12) * S,
        legTopY: -0.008 * S,
        legLen: 0.245 * S * inseamRatio,
        legCenterX: Math.max(0.090, hostHalfW * 0.55) * S,
        legSplayX: 0.016 * S,
        rThighTopX: Math.max(0.084, hostHalfW * 0.51) * S,
        rThighTopZ: Math.max(0.094, hostHalfD * 0.78) * S,
        rThighBotX: Math.max(0.074, hostHalfW * 0.45) * S,
        rThighBotZ: Math.max(0.082, hostHalfD * 0.68) * S,
        beltY: 0.098 * S,
        beltH: 0.040 * S,
        pouchW: 0.044 * S,
        pouchH: 0.125 * S * clamp(inseamRatio, 0.85, 1.15, 1.0),
        pouchD: 0.118 * S,
        pouchY: -0.088 * S * clamp(inseamRatio, 0.9, 1.12, 1.0),
        hasDropPouch
    });

    const matFabric = makeMat('mat_ripstop_main', 'primary_surface', {
        color: pal.fabric, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_cordura_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.74, metalness: 0.04, microKind: 'cloth', weathering: 'subtle'
    });
    const matLiner = makeMat('mat_inner_liner', 'cloth_accent', {
        color: pal.liner, roughness: 0.90, metalness: 0.0
    });
    const matHardware = makeMat('mat_buckle_metal', 'metal_hardware', {
        color: pal.hardware, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matPolymer = makeMat('mat_polymer_clip', 'secondary_trim', {
        color: pal.polymer, roughness: 0.46, metalness: 0.08
    });
    const matBeacon = makeMat('mat_beacon_core', 'emissive_core', {
        color: pal.beacon, roughness: 0.14, metalness: 0.10,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPatchDecal = makeCanvasDecal('mat_tactical_patch', (ctx, w, h) => {
        ctx.fillStyle = pal.patchBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.patchInk;
        ctx.lineWidth = Math.round(w * 0.055);
        ctx.strokeRect(w * 0.06, h * 0.06, w * 0.88, h * 0.88);
        ctx.fillStyle = pal.patchInk;
        ctx.beginPath();
        ctx.moveTo(w * 0.22, h * 0.48);
        ctx.lineTo(w * 0.50, h * 0.24);
        ctx.lineTo(w * 0.78, h * 0.48);
        ctx.lineTo(w * 0.68, h * 0.56);
        ctx.lineTo(w * 0.50, h * 0.40);
        ctx.lineTo(w * 0.32, h * 0.56);
        ctx.closePath();
        ctx.fill();
        ctx.font = `bold ${Math.round(h * 0.22)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TAC-05', w * 0.5, h * 0.75, w * 0.76);
    }, { width: 256, height: 256, roughness: 0.78, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
        if (matByName.mat_ripstop_main) matByName.mat_ripstop_main.color.set(p.fabric);
        if (matByName.mat_cordura_trim) matByName.mat_cordura_trim.color.set(p.trim);
        if (matByName.mat_inner_liner) matByName.mat_inner_liner.color.set(p.liner);
        if (matByName.mat_buckle_metal) matByName.mat_buckle_metal.color.set(p.hardware);
        if (matByName.mat_polymer_clip) matByName.mat_polymer_clip.color.set(p.polymer);
        if (matByName.mat_beacon_core) {
            matByName.mat_beacon_core.color.set(p.beacon);
            setDayEmissive(matByName.mat_beacon_core, p.beacon, 0.22);
            setNightEmissive(matByName.mat_beacon_core, p.beacon, 1.45);
        }
    });

    const makeSuperellipseRing = (segCount, exp) => {
        const pts = [];
        for (let i = 0; i < segCount; i++) {
            const a = (i / segCount) * Math.PI * 2;
            const ca = Math.cos(a);
            const sa = Math.sin(a);
            pts.push([
                Math.sign(ca) * Math.pow(Math.abs(ca), exp),
                Math.sign(sa) * Math.pow(Math.abs(sa), exp)
            ]);
        }
        return pts;
    };

    const pelvisProfile = makeSuperellipseRing(18, 0.86);
    const legProfile = makeSuperellipseRing(16, 0.92);

    const pelvisGeo = makeLoftSurface(
        [
            [0, L.pelvisBotY, -0.004 * S],
            [0, -0.015 * S, -0.006 * S],
            [0, 0.055 * S, -0.004 * S],
            [0, L.waistTopY, 0]
        ],
        [
            { t: 0.0, profile: pelvisProfile, scaleX: L.hipRx * 0.88, scaleY: L.hipRz * 0.84 },
            { t: 0.34, profile: pelvisProfile, scaleX: L.hipRx, scaleY: L.hipRz },
            { t: 0.72, profile: pelvisProfile, scaleX: L.waistRx * 1.04, scaleY: L.waistRz * 1.04 },
            { t: 1.0, profile: pelvisProfile, scaleX: L.waistRx, scaleY: L.waistRz }
        ],
        { tubularSeg: 14, radialSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
    );
    const pelvisMesh = markNamedPart(makeMesh('shorts_pelvis_shell', pelvisGeo, matFabric));
    animGroup.add(pelvisMesh);

    const waistCavityGeo = makeLoftSurface(
        [
            [0, L.waistTopY - 0.022 * S, 0],
            [0, L.waistTopY + 0.004 * S, 0]
        ],
        [
            { t: 0.0, profile: pelvisProfile, scaleX: L.waistRx * 0.84, scaleY: L.waistRz * 0.84 },
            { t: 1.0, profile: pelvisProfile, scaleX: L.waistRx * 0.88, scaleY: L.waistRz * 0.88 }
        ],
        { tubularSeg: 4, radialSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: false }
    );
    animGroup.add(makeMesh('shorts_waist_cavity', waistCavityGeo, matLiner, false));

    const gussetMesh = makeMesh('shorts_gusset_bridge', makeRoundedBox(L.legCenterX * 1.15, 0.068 * S, L.hipRz * 1.52, 0.018 * S, 2, 2.4), matTrim);
    gussetMesh.position.set(0, L.pelvisBotY + 0.012 * S, -0.004 * S);
    animGroup.add(gussetMesh);

    const legBotY = L.legTopY - L.legLen;
    const flapOpenRad = openAmount * (Math.PI * 0.48);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const xTop = sgn * L.legCenterX;
        const xBot = sgn * (L.legCenterX + L.legSplayX);
        const legGeo = makeLoftSurface(
            [
                [xTop, L.legTopY + 0.022 * S, -0.004 * S],
                [xTop + sgn * 0.006 * S, L.legTopY - L.legLen * 0.45, 0.002 * S],
                [xBot, legBotY, 0.008 * S]
            ],
            [
                { t: 0.0, profile: legProfile, scaleX: L.rThighTopX, scaleY: L.rThighTopZ },
                { t: 0.48, profile: legProfile, scaleX: (L.rThighTopX + L.rThighBotX) * 0.51, scaleY: (L.rThighTopZ + L.rThighBotZ) * 0.51 },
                { t: 1.0, profile: legProfile, scaleX: L.rThighBotX, scaleY: L.rThighBotZ }
            ],
            { tubularSeg: 12, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
        );
        const legMesh = markNamedPart(makeMesh(`shorts_leg_${side}`, legGeo, matFabric));
        animGroup.add(legMesh);

        const legCavityGeo = makeLoftSurface(
            [
                [xBot, legBotY + 0.020 * S, 0.008 * S],
                [xBot, legBotY - 0.003 * S, 0.008 * S]
            ],
            [
                { t: 0.0, profile: legProfile, scaleX: L.rThighBotX * 0.84, scaleY: L.rThighBotZ * 0.84 },
                { t: 1.0, profile: legProfile, scaleX: L.rThighBotX * 0.86, scaleY: L.rThighBotZ * 0.86 }
            ],
            { tubularSeg: 3, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: false }
        );
        animGroup.add(makeMesh(`shorts_leg_cavity_${side}`, legCavityGeo, matLiner, false));

        const hemPts = [];
        const hemSeg = 18;
        for (let i = 0; i < hemSeg; i++) {
            const a = (i / hemSeg) * Math.PI * 2;
            const ca = Math.cos(a);
            const sa = Math.sin(a);
            const sx = Math.sign(ca) * Math.pow(Math.abs(ca), 0.92);
            const sz = Math.sign(sa) * Math.pow(Math.abs(sa), 0.92);
            hemPts.push([
                xBot + sx * (L.rThighBotX + 0.004 * S),
                legBotY + 0.012 * S,
                0.008 * S + sz * (L.rThighBotZ + 0.004 * S)
            ]);
        }
        const hemGeo = makeTaperedTube(hemPts, 0.011 * S, 20, 8, { closed: true, profile: 'd_trim', normalHint: [0, 1, 0], aspect: 1.35 });
        animGroup.add(makeMesh(`shorts_hem_cuff_${side}`, hemGeo, matTrim));

        const slashPts = [
            [sgn * (L.waistRx * 0.56), L.waistTopY - 0.044 * S, L.waistRz * 0.85],
            [sgn * (L.hipRx * 0.82), L.waistTopY - 0.095 * S, L.hipRz * 0.58],
            [sgn * (L.hipRx * 0.95), L.waistTopY - 0.145 * S, L.hipRz * 0.24]
        ];
        const slashTrim = makeMesh(`front_slash_pocket_${side}`, makeTaperedTube(slashPts, 0.009 * S, 10, 6, { profile: 'd_trim', normalHint: [0, 0, 1] }), matTrim);
        animGroup.add(slashTrim);

        const pouchFace = side === 'l' ? '+x' : '-x';
        const pouchCenterX = sgn * (L.legCenterX + L.rThighTopX + L.pouchW * 0.36);
        const pouchGeo = makeRecessedPanel(L.pouchW, L.pouchH, L.pouchD, 0.011 * S, 0.018 * S, 0.005 * S, { upAxis: pouchFace });
        const pouchMesh = markNamedPart(makeMesh(`cargo_pouch_${side}`, pouchGeo, matFabric));
        pouchMesh.position.set(pouchCenterX, L.pouchY, 0.004 * S);
        animGroup.add(pouchMesh);

        const hingeX = sgn * (L.legCenterX + L.rThighTopX - 0.004 * S);
        const hingeY = L.pouchY + L.pouchH * 0.5 + 0.004 * S;
        const flapPivot = markNamedPart(mountPivotAtLocal(`pouch_flap_${side}_pivot`, animGroup, [hingeX, hingeY, 0.004 * S], {
            role: 'pouch_flap',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: side === 'l' ? { z: [-105, 0] } : { z: [0, 105] },
            defaultOpenRatio: openAmount
        }));
        const flapHost = makeOffsetGroup(flapPivot, `pouch_flap_${side}_offset`, { rot: [0, 0, sgn * flapOpenRad] });

        const flapThick = 0.016 * S;
        const flapDropH = 0.046 * S;
        const flapTopBridge = makeMesh(`cargo_flap_bridge_${side}`, makeRoundedBox(L.pouchW + 0.018 * S, flapThick, L.pouchD + 0.010 * S, 0.005 * S, 2, 2.4), matTrim);
        flapTopBridge.position.set(sgn * (L.pouchW * 0.5 + 0.004 * S), 0, 0);
        flapHost.add(flapTopBridge);

        const flapDrop = markNamedPart(makeMesh(`cargo_flap_${side}`, makeRoundedBox(flapThick, flapDropH, L.pouchD + 0.008 * S, 0.005 * S, 2, 2.4), matTrim));
        flapDrop.position.set(sgn * (L.pouchW + 0.008 * S), -flapDropH * 0.44, 0);
        flapHost.add(flapDrop);

        for (const zFrac of [-0.28, 0.28]) {
            const strapMesh = makeMesh(`cargo_strap_${side}_${zFrac > 0 ? 'f' : 'r'}`, makeRoundedBox(0.010 * S, 0.036 * S, 0.016 * S, 0.003 * S, 2, 2.3), matPolymer);
            strapMesh.position.set(sgn * (L.pouchW + 0.014 * S), -flapDropH * 0.58, zFrac * L.pouchD);
            flapHost.add(strapMesh);
        }

        mountSurfaceDecal(`cargo_patch_${side}`, flapDrop, matPatchDecal, [0.034 * S, 0.034 * S], {
            face: pouchFace,
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            parent: flapHost
        });

        const rearPocket = makeMesh(`rear_pocket_${side}`, makeRoundedBox(0.095 * S, 0.088 * S, 0.022 * S, 0.007 * S, 2, 2.4), matFabric);
        rearPocket.position.set(sgn * (L.hipRx * 0.46), 0.012 * S, -(L.hipRz * 0.96));
        rearPocket.rotation.y = -sgn * 0.22;
        animGroup.add(rearPocket);

        const rearFlap = makeMesh(`rear_pocket_flap_${side}`, makeRoundedBox(0.100 * S, 0.032 * S, 0.026 * S, 0.006 * S, 2, 2.4), matTrim);
        rearFlap.position.set(sgn * (L.hipRx * 0.46), 0.044 * S, -(L.hipRz * 0.99));
        rearFlap.rotation.y = -sgn * 0.22;
        animGroup.add(rearFlap);

        const rearBtn = makeMesh(`rear_pocket_btn_${side}`, makeRoundedBox(0.014 * S, 0.014 * S, 0.008 * S, 0.004 * S, 2, 2.4), matPolymer);
        rearBtn.position.set(sgn * (L.hipRx * 0.46), 0.036 * S, -(L.hipRz * 1.06));
        animGroup.add(rearBtn);

        if (L.hasDropPouch) {
            const toggleMesh = makeMesh(`hem_cord_toggle_${side}`, makeRoundedBox(0.016 * S, 0.020 * S, 0.016 * S, 0.005 * S, 2, 2.4), matPolymer);
            toggleMesh.position.set(xBot + sgn * (L.rThighBotX + 0.010 * S), legBotY + 0.014 * S, -0.006 * S);
            animGroup.add(toggleMesh);
        }
    }

    const beltPts = [];
    const beltSeg = 24;
    for (let i = 0; i < beltSeg; i++) {
        const a = (i / beltSeg) * Math.PI * 2;
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        const sx = Math.sign(ca) * Math.pow(Math.abs(ca), 0.86);
        const sz = Math.sign(sa) * Math.pow(Math.abs(sa), 0.86);
        beltPts.push([
            sx * (L.waistRx + 0.010 * S),
            L.beltY,
            sz * (L.waistRz + 0.010 * S)
        ]);
    }
    const beltGeo = makeTaperedTube(beltPts, 0.012 * S, 28, 8, { closed: true, profile: 'strap', normalHint: [0, 1, 0], aspect: 1.75 });
    animGroup.add(markNamedPart(makeMesh('tactical_belt_band', beltGeo, matTrim)));

    const loopAnglesDeg = [32, -32, 92, -92, 148, -148];
    for (let i = 0; i < loopAnglesDeg.length; i++) {
        const rad = (loopAnglesDeg[i] * Math.PI) / 180;
        const sa = Math.sin(rad);
        const ca = Math.cos(rad);
        const sx = Math.sign(sa) * Math.pow(Math.abs(sa), 0.86);
        const sz = Math.sign(ca) * Math.pow(Math.abs(ca), 0.86);
        const loopMesh = makeMesh(`belt_loop_${i}`, makeRoundedBox(0.018 * S, L.beltH + 0.016 * S, 0.014 * S, 0.004 * S, 2, 2.3), matFabric);
        loopMesh.position.set(sx * (L.waistRx + 0.014 * S), L.beltY, sz * (L.waistRz + 0.014 * S));
        loopMesh.rotation.y = rad;
        animGroup.add(loopMesh);
    }

    const buckleZ = L.waistRz + 0.020 * S;
    const buckleBody = markNamedPart(makeMesh('cobra_buckle_body', makeRoundedBox(0.068 * S, 0.048 * S, 0.020 * S, 0.007 * S, 2, 2.5), matPolymer));
    buckleBody.position.set(0, L.beltY, buckleZ);
    animGroup.add(buckleBody);

    const bucklePlate = makeMesh('cobra_buckle_plate', makeRoundedBox(0.052 * S, 0.036 * S, 0.012 * S, 0.005 * S, 2, 2.4), matHardware);
    bucklePlate.position.set(0, L.beltY, buckleZ + 0.007 * S);
    animGroup.add(bucklePlate);

    for (const sgn of [1, -1]) {
        const ear = makeMesh(`cobra_buckle_ear_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.016 * S, 0.018 * S, 0.014 * S, 0.004 * S, 2, 2.3), matHardware);
        ear.position.set(sgn * 0.036 * S, L.beltY + 0.014 * S, buckleZ + 0.003 * S);
        animGroup.add(ear);
    }

    const bucklePip = makeMesh('cobra_buckle_pip', makeRoundedBox(0.018 * S, 0.007 * S, 0.006 * S, 0.002 * S, 2, 2.3), matBeacon, false);
    bucklePip.position.set(0, L.beltY, buckleZ + 0.014 * S);
    animGroup.add(bucklePip);

    const flyPlacket = makeMesh('front_fly_placket', makeRoundedBox(0.034 * S, 0.118 * S, 0.016 * S, 0.005 * S, 2, 2.4), matTrim);
    flyPlacket.position.set(0.006 * S, 0.014 * S, L.hipRz * 0.96);
    animGroup.add(flyPlacket);

    const flyButton = makeMesh('front_fly_snap', makeRoundedBox(0.016 * S, 0.016 * S, 0.008 * S, 0.005 * S, 2, 2.4), matHardware);
    flyButton.position.set(0.004 * S, 0.064 * S, L.hipRz * 1.03);
    animGroup.add(flyButton);

    const seatPatch = makeMesh('seat_reinforce_panel', makeRoundedBox(L.hipRx * 1.32, 0.115 * S, 0.022 * S, 0.010 * S, 2, 2.4), matTrim);
    seatPatch.position.set(0, -0.012 * S, -(L.hipRz * 0.91));
    animGroup.add(seatPatch);

    const rearMolle = makeMesh('rear_molle_strip', makeRoundedBox(0.145 * S, 0.028 * S, 0.014 * S, 0.004 * S, 2, 2.3), matTrim);
    rearMolle.position.set(0, L.beltY - 0.034 * S, -(L.waistRz + 0.008 * S));
    animGroup.add(rearMolle);

    if (L.hasDropPouch) {
        const dropY = legBotY + 0.056 * S;
        const dropX = -(L.legCenterX + L.legSplayX * 0.75);
        const strapPts = [];
        const sSeg = 18;
        for (let i = 0; i < sSeg; i++) {
            const a = (i / sSeg) * Math.PI * 2;
            const ca = Math.cos(a);
            const sa = Math.sin(a);
            const sx = Math.sign(ca) * Math.pow(Math.abs(ca), 0.92);
            const sz = Math.sign(sa) * Math.pow(Math.abs(sa), 0.92);
            strapPts.push([
                dropX + sx * (L.rThighBotX + 0.010 * S),
                dropY,
                0.006 * S + sz * (L.rThighBotZ + 0.010 * S)
            ]);
        }
        const legStrapGeo = makeTaperedTube(strapPts, 0.008 * S, 20, 6, { closed: true, profile: 'strap', normalHint: [0, 1, 0], aspect: 1.65 });
        animGroup.add(makeMesh('drop_pouch_leg_strap', legStrapGeo, matTrim));

        const dropBody = markNamedPart(makeMesh('drop_leg_pouch_body', makeRoundedBox(0.038 * S, 0.082 * S, 0.072 * S, 0.009 * S, 2, 2.4), matTrim));
        dropBody.position.set(dropX - (L.rThighBotX + 0.022 * S), dropY + 0.008 * S, 0.016 * S);
        animGroup.add(dropBody);

        const dropCap = makeMesh('drop_leg_pouch_lid', makeRoundedBox(0.042 * S, 0.024 * S, 0.076 * S, 0.006 * S, 2, 2.4), matPolymer);
        dropCap.position.set(dropX - (L.rThighBotX + 0.023 * S), dropY + 0.044 * S, 0.016 * S);
        animGroup.add(dropCap);

        const chemTube = makeMesh('tactical_chemlight_tube', makeRoundedBox(0.013 * S, 0.068 * S, 0.013 * S, 0.005 * S, 2, 2.4), matBeacon, false);
        chemTube.position.set(dropX - (L.rThighBotX + 0.022 * S), dropY + 0.006 * S, 0.056 * S);
        animGroup.add(chemTube);

        const chemCap = makeMesh('tactical_chemlight_cap', makeRoundedBox(0.016 * S, 0.014 * S, 0.016 * S, 0.004 * S, 2, 2.3), matPolymer);
        chemCap.position.set(dropX - (L.rThighBotX + 0.022 * S), dropY + 0.040 * S, 0.056 * S);
        animGroup.add(chemCap);

        const carabinerPts = [
            [L.waistRx * 0.70, L.beltY - 0.014 * S, L.waistRz * 0.78],
            [L.waistRx * 0.76, L.beltY - 0.044 * S, L.waistRz * 0.84],
            [L.waistRx * 0.68, L.beltY - 0.068 * S, L.waistRz * 0.86],
            [L.waistRx * 0.62, L.beltY - 0.044 * S, L.waistRz * 0.80]
        ];
        animGroup.add(markNamedPart(makeMesh('hip_carabiner_clip', makeTaperedTube(carabinerPts, 0.0055 * S, 14, 6, { closed: true }), matHardware)));

        const paracordPts = [
            [L.waistRx * 0.68, L.beltY - 0.064 * S, L.waistRz * 0.85],
            [L.waistRx * 0.72, L.beltY - 0.095 * S, L.waistRz * 0.88],
            [L.waistRx * 0.67, L.beltY - 0.118 * S, L.waistRz * 0.86]
        ];
        animGroup.add(makeMesh('hip_paracord_lanyard', makeTaperedTube(paracordPts, [0.007 * S, 0.009 * S, 0.006 * S], 10, 6), matTrim));
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'prop_small' });
    addSocket('belt_pouch_l', animGroup, [L.waistRx + 0.022 * S, L.beltY, 0.02 * S], [0, Math.PI * 0.5, 0], { accepts: ['pickup', 'prop_small', 'tool'] });
    addSocket('hip_holster_r', animGroup, [-(L.waistRx + 0.022 * S), L.beltY - 0.02 * S, 0.01 * S], [0, -Math.PI * 0.5, 0], { accepts: ['weapon_melee', 'weapon_ranged', 'tool'] });

    addCollider({
        name: 'col_shorts_pelvis',
        type: 'box',
        parentNode: animGroup,
        center: [0, 0.03 * S, 0],
        halfExtents: [L.hipRx + 0.02 * S, 0.10 * S, L.hipRz + 0.02 * S],
        layer: 'equipment'
    });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        addCollider({
            name: `col_shorts_leg_${side}`,
            type: 'capsule',
            parentNode: animGroup,
            center: [sgn * (L.legCenterX + L.legSplayX * 0.5), L.legTopY - L.legLen * 0.5, 0.002 * S],
            radius: Math.max(L.rThighTopX, L.rThighTopZ) + (side === 'l' ? L.pouchW * 0.5 : L.pouchW * 0.6),
            height: L.legLen,
            axis: 'y',
            layer: 'equipment'
        });
    }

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