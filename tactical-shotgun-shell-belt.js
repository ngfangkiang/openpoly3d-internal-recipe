// Asset: tactical_shotgun_shell_belt | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Tactical 12-gauge shotgun shell waist belt & optional cross-chest bandolier with Cobra buckle, hinged utility pouch & IFF beacon.
// Archetype: #5 wearable_accessory | Rig: hinge_mechanism | Pivot: attach-point (locked)

export const meta = {
    id: 'tactical_shotgun_shell_belt',
    name: 'Tactical Shotgun Shell Belt',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_waist', 'ammo_carrier', 'openable_pouch'],
    sceneTags: ['tactical', 'shotgun', 'ammo', 'belt', 'wearable', 'military'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_olive', options: ['ranger_olive', 'stealth_noir', 'desert_coyote'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        shellCount: { type: 'number', group: 'structure', default: 12, min: 8, max: 16, step: 4 },
        hasBandolier: { type: 'boolean', group: 'structure', default: false },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger 12-Gauge Belt', values: { colorway: 'ranger_olive', fitClearance: 1.0, shellCount: 12, hasBandolier: false, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Recon Belt', values: { colorway: 'desert_coyote', fitClearance: 0.9, shellCount: 8, hasBandolier: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Breacher Rig', values: { colorway: 'stealth_noir', fitClearance: 1.15, shellCount: 16, hasBandolier: true, openAmount: 0.25, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Breacher', values: { colorway: 'stealth_noir', fitClearance: 1.0, shellCount: 12, hasBandolier: true, openAmount: 0.75, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Heavy Loadout', values: { colorway: 'desert_coyote', fitClearance: 1.05, shellCount: 16, hasBandolier: false, openAmount: 0.5, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_combat_helmet', 'tactical_breacher_shotgun', 'ammo_crate_tactical', 'military_recon_backpack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_olive', 'stealth_noir', 'desert_coyote'], 'ranger_olive');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const shellCount = clampInt(options.shellCount, 8, 16, 12);
    const hasBandolier = options.hasBandolier !== undefined ? Boolean(options.hasBandolier) : false;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, shellCount, hasBandolier, openAmount, nightMode, scale: S });

    const PALETTES = {
        ranger_olive: { webbing: '#4A5E44', leather: '#5A3A22', hull: '#C93B4B', buckle: '#3A414A', brass: '#D4A24C', rubber: '#282D34', beacon: '#00E5FF' },
        stealth_noir: { webbing: '#2E333B', leather: '#3D434D', hull: '#2F6FD6', buckle: '#4F5763', brass: '#D4A24C', rubber: '#1F2329', beacon: '#39FF88' },
        desert_coyote: { webbing: '#A0835D', leather: '#6E4726', hull: '#D96B27', buckle: '#47433D', brass: '#D4A24C', rubber: '#332F2B', beacon: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_olive;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('ammo_quiver', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const baseRx = Math.max(0.205, (clr.torsoHalfW || 0.21) * 1.04) * fitClearance;
    const baseRz = Math.max(0.155, (clr.torsoDepth ? clr.torsoDepth * 0.56 : 0.16) * 1.04) * fitClearance;

    const L = strictLayout({
        S,
        rx: baseRx * S,
        rz: baseRz * S,
        beltH: 0.084 * S,
        beltThick: 0.024 * S,
        rShell: 0.0118 * S,
        rRim: 0.0136 * S,
        shellH: 0.072 * S,
        brassH: 0.022 * S,
        pouchW: 0.068 * S,
        pouchH: 0.118 * S,
        pouchD: 0.104 * S,
        buckleW: 0.112 * S,
        buckleH: 0.094 * S,
        buckleD: 0.032 * S,
        rRivet: 0.0055 * S,
        rBeacon: 0.0095 * S,
        beaconH: 0.092 * S
    });

    const matWebbing = makeMat('mat_belt_webbing', 'cloth_accent', {
        color: pal.webbing, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matLeather = makeMat('mat_leather_trim', 'primary_surface', {
        color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather', weathering: 'subtle'
    });
    const matHull = makeMat('mat_shell_hull', 'secondary_trim', {
        color: pal.hull, roughness: 0.34, metalness: 0.06, clearcoat: 0.35, clearcoatRoughness: 0.22
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
    });
    const matBuckle = makeMat('mat_gunmetal_buckle', 'metal_hardware', {
        color: pal.buckle, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, microKind: 'knurled_grip'
    });
    const matRubber = makeMat('mat_rubber_pad', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matBeacon = makeMat('mat_glow_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.14, metalness: 0.08,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPatchDecal = makeCanvasDecal('mat_tactical_patch', (ctx, w, h) => {
        ctx.fillStyle = '#23282E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = Math.round(w * 0.035);
        ctx.strokeRect(w * 0.05, h * 0.07, w * 0.90, h * 0.86);
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(w * 0.10, h * 0.15, w * 0.80, h * 0.16);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(h * 0.30)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('12 GA', w * 0.5, h * 0.53, w * 0.78);
        ctx.fillStyle = '#D4A24C';
        ctx.font = `bold ${Math.round(h * 0.15)}px sans-serif`;
        ctx.fillText('BREACHER', w * 0.5, h * 0.79, w * 0.78);
    }, { width: 512, height: 256, roughness: 0.82, metalness: 0.02, transparent: false });

    const matBuckleDecal = makeCanvasDecal('mat_buckle_badge', (ctx, w, h) => {
        ctx.fillStyle = '#2A3038';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = Math.round(w * 0.04);
        ctx.strokeRect(w * 0.06, h * 0.10, w * 0.88, h * 0.80);
        ctx.fillStyle = '#D4A24C';
        ctx.font = `bold ${Math.round(h * 0.36)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LOCK', w * 0.5, h * 0.52, w * 0.76);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.35, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
        if (matByName.mat_belt_webbing) matByName.mat_belt_webbing.color.set(p.webbing);
        if (matByName.mat_leather_trim) matByName.mat_leather_trim.color.set(p.leather);
        if (matByName.mat_shell_hull) matByName.mat_shell_hull.color.set(p.hull);
        if (matByName.mat_gunmetal_buckle) matByName.mat_gunmetal_buckle.color.set(p.buckle);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_rubber_pad) matByName.mat_rubber_pad.color.set(p.rubber);
        if (matByName.mat_glow_beacon) {
            matByName.mat_glow_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_glow_beacon, p.beacon, 0.25);
            setNightEmissive(matByName.mat_glow_beacon, p.beacon, 1.55);
        }
    });

    const evalBeltPoint = (theta, radOffset = 0, yOffset = 0) => {
        const c = Math.cos(theta);
        const s = Math.sin(theta);
        const exp = 0.92;
        const sx = Math.sign(s) * Math.pow(Math.abs(s), exp);
        const cz = Math.sign(c) * Math.pow(Math.abs(c), exp);
        const x = (L.rx + radOffset) * sx;
        const z = (L.rz + radOffset) * cz;
        const nx = sx / Math.max(0.01, L.rx);
        const nz = cz / Math.max(0.01, L.rz);
        const nLen = Math.hypot(nx, nz) || 1;
        return { pos: [x, yOffset, z], normal: [nx / nLen, 0, nz / nLen], yaw: Math.atan2(nx, nz) };
    };

    const beltPts = [];
    const upperPipePts = [];
    const lowerPipePts = [];
    const linerPts = [];
    const ringSegs = 40;
    for (let i = 0; i < ringSegs; i++) {
        const th = (i / ringSegs) * Math.PI * 2;
        beltPts.push(evalBeltPoint(th, 0, 0).pos);
        upperPipePts.push(evalBeltPoint(th, L.beltThick * 0.22, L.beltH * 0.45).pos);
        lowerPipePts.push(evalBeltPoint(th, L.beltThick * 0.22, -L.beltH * 0.45).pos);
        linerPts.push(evalBeltPoint(th, -L.beltThick * 0.40, 0).pos);
    }

    const beltCoreMesh = markNamedPart(makeMesh(
        'belt_webbing_band',
        makeTaperedTube(beltPts, L.beltThick * 0.5, 44, 10, {
            closed: true, profile: 'rect', aspect: L.beltH / L.beltThick, squareness: 0.72, normalHint: [0, 1, 0]
        }),
        matWebbing
    ));
    const upperPipeMesh = makeMesh(
        'belt_edge_piping_top',
        makeTaperedTube(upperPipePts, 0.0068 * S, 40, 8, { closed: true, normalHint: [0, 1, 0] }),
        matLeather
    );
    const lowerPipeMesh = makeMesh(
        'belt_edge_piping_bot',
        makeTaperedTube(lowerPipePts, 0.0068 * S, 40, 8, { closed: true, normalHint: [0, 1, 0] }),
        matLeather
    );
    const innerLinerMesh = makeMesh(
        'belt_inner_liner',
        makeTaperedTube(linerPts, L.beltThick * 0.34, 40, 8, {
            closed: true, profile: 'rect', aspect: (L.beltH * 0.82) / (L.beltThick * 0.68), squareness: 0.65, normalHint: [0, 1, 0]
        }),
        matRubber
    );
    animGroup.add(beltCoreMesh, upperPipeMesh, lowerPipeMesh, innerLinerMesh);

    const buildShotgunShell = (name, parent, pos, rot, includeLoop = true) => {
        const grp = makeGroup(name);
        grp.position.set(pos[0], pos[1], pos[2]);
        grp.rotation.set(rot[0], rot[1], rot[2]);

        const brassProfile = [
            [0, -L.shellH * 0.5],
            [L.rRim, -L.shellH * 0.5],
            [L.rRim, -L.shellH * 0.5 + 0.0042 * S],
            [L.rShell * 1.03, -L.shellH * 0.5 + 0.0052 * S],
            [L.rShell * 1.03, -L.shellH * 0.5 + L.brassH],
            [0, -L.shellH * 0.5 + L.brassH]
        ];
        const hullProfile = [
            [0, -L.shellH * 0.5 + L.brassH - 0.002 * S],
            [L.rShell, -L.shellH * 0.5 + L.brassH - 0.002 * S],
            [L.rShell, L.shellH * 0.5 - 0.006 * S],
            [L.rShell * 0.86, L.shellH * 0.5],
            [L.rShell * 0.42, L.shellH * 0.5 - 0.003 * S],
            [0, L.shellH * 0.5 - 0.003 * S]
        ];
        const brassMesh = makeMesh(`${name}_brass`, makeLatheProfile(brassProfile, 12), matBrass);
        const hullMesh = makeMesh(`${name}_hull`, makeLatheProfile(hullProfile, 12), matHull);
        grp.add(brassMesh, hullMesh);

        if (includeLoop) {
            const loopMesh = makeMesh(
                `${name}_loop`,
                makeRoundedBox(L.rShell * 2.45, L.beltH * 0.54, L.rShell * 2.45, 0.0045 * S, 2, 2.3),
                matRubber
            );
            loopMesh.position.set(0, 0.002 * S, -L.rShell * 0.38);
            grp.add(loopMesh);
        }
        parent.add(grp);
        return grp;
    };

    // Front Cobra Quick-Release Buckle (+Z)
    const buckleGroup = markNamedPart(makeGroup('cobra_buckle_assembly'));
    buckleGroup.position.set(0, 0, L.rz + L.beltThick * 0.35);
    const buckleBody = makeMesh(
        'cobra_buckle_housing',
        makeRecessedPanel(L.buckleW, L.buckleH, L.buckleD, 0.016 * S, 0.011 * S, 0.006 * S, { upAxis: '+z' }),
        matBuckle
    );
    buckleGroup.add(buckleBody);

    const buckleCenterBar = makeMesh(
        'cobra_buckle_center_bar',
        makeRoundedBox(L.buckleW * 0.52, L.buckleH * 0.54, L.buckleD * 0.42, 0.006 * S, 2, 2.4),
        matBuckle
    );
    buckleCenterBar.position.set(0, 0, L.buckleD * 0.24);
    buckleGroup.add(buckleCenterBar);
    mountSurfaceDecal('buckle_badge_decal', buckleCenterBar, matBuckleDecal, [L.buckleW * 0.42, L.buckleH * 0.36], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: buckleGroup
    });

    const buckleLatchPivot = markNamedPart(mountPivotAtLocal('buckle_latch_pivot', buckleGroup, [-L.buckleW * 0.32, 0, L.buckleD * 0.12], {
        role: 'buckle_latch', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [0, 28] }, defaultOpenRatio: openAmount
    }));
    const buckleLatchOffset = makeOffsetGroup(buckleLatchPivot, 'buckle_latch_offset', { rot: [0, openAmount * 0.42, 0] });
    const latchTongue = makeMesh(
        'cobra_latch_tongue',
        makeRoundedBox(L.buckleW * 0.46, L.buckleH * 0.40, L.buckleD * 0.46, 0.005 * S, 2, 2.4),
        matBrass
    );
    latchTongue.position.set(L.buckleW * 0.16, 0, 0.004 * S);
    buckleLatchOffset.add(latchTongue);

    for (const [idx, sy] of [-1, 1].entries()) {
        const ear = makeMesh(
            `cobra_release_ear_${idx}`,
            makeRoundedBox(0.032 * S, 0.022 * S, 0.022 * S, 0.005 * S, 2, 2.4),
            matBrass
        );
        ear.position.set(L.buckleW * 0.14, sy * (L.buckleH * 0.52), 0.002 * S);
        buckleLatchOffset.add(ear);
    }

    for (const [idx, sx] of [-1, 1].entries()) {
        const keeper = makeMesh(
            `belt_keeper_loop_${idx}`,
            makeRoundedBox(0.024 * S, L.beltH * 1.12, L.beltThick * 1.55, 0.006 * S, 2, 2.4),
            matLeather
        );
        keeper.position.set(sx * (L.buckleW * 0.62), 0, -L.beltThick * 0.30);
        buckleGroup.add(keeper);

        for (const [rIdx, sy] of [-1, 1].entries()) {
            const riv = makeMesh(`buckle_rivet_${idx}_${rIdx}`, new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.012 * S, 8), matBrass);
            riv.rotation.x = Math.PI * 0.5;
            riv.position.set(sx * (L.buckleW * 0.62), sy * (L.beltH * 0.28), L.beltThick * 0.45);
            buckleGroup.add(riv);
        }
    }
    animGroup.add(buckleGroup);

    // Left-Side Articulated Utility / Dump Pouch (+X) + IFF Glow-Stick Beacon
    const leftSidePt = evalBeltPoint(Math.PI * 0.48, L.beltThick * 0.32, -0.012 * S);
    const pouchBase = markNamedPart(makeGroup('utility_pouch_assembly'));
    pouchBase.position.set(leftSidePt.pos[0] + L.pouchW * 0.40, leftSidePt.pos[1], leftSidePt.pos[2]);

    const pouchBody = makeMesh(
        'utility_pouch_body',
        makeRecessedPanel(L.pouchW, L.pouchH, L.pouchD, 0.011 * S, L.pouchH * 0.46, 0.007 * S, { upAxis: '+y' }),
        matLeather
    );
    pouchBase.add(pouchBody);

    const pouchBeltBridge = makeMesh(
        'utility_pouch_bridge',
        makeRoundedBox(0.028 * S, L.beltH * 1.06, L.pouchD * 0.72, 0.006 * S, 2, 2.4),
        matWebbing
    );
    pouchBeltBridge.position.set(-L.pouchW * 0.46, 0.012 * S, 0);
    pouchBase.add(pouchBeltBridge);

    // Spare shells nestled inside the recessed pouch cavity
    for (const [sIdx, dz] of [-0.018 * S, 0.018 * S].entries()) {
        buildShotgunShell(`pouch_spare_shell_${sIdx}`, pouchBase, [0, L.pouchH * 0.14, dz], [0, 0, (rand() - 0.5) * 0.08], false);
    }

    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', pouchBase, [-L.pouchW * 0.44, L.pouchH * 0.48, 0], {
        role: 'pouch_flap', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const flapOpenOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', { rot: [0, 0, openAmount * 1.48] });
    const flapTopMesh = makeMesh(
        'pouch_flap_top',
        makeRoundedBox(L.pouchW * 1.08, 0.016 * S, L.pouchD * 1.04, 0.006 * S, 2, 2.4),
        matWebbing
    );
    flapTopMesh.position.set(L.pouchW * 0.48, 0.008 * S, 0);
    const flapFrontDrop = makeMesh(
        'pouch_flap_front',
        makeRoundedBox(0.016 * S, L.pouchH * 0.52, L.pouchD * 1.02, 0.006 * S, 2, 2.4),
        matWebbing
    );
    flapFrontDrop.position.set(L.pouchW * 0.96, -L.pouchH * 0.22, 0);
    const flapClasp = makeMesh(
        'pouch_flap_clasp',
        makeRoundedBox(0.018 * S, 0.026 * S, 0.028 * S, 0.005 * S, 2, 2.4),
        matBrass
    );
    flapClasp.position.set(L.pouchW * 1.03, -L.pouchH * 0.44, 0);
    flapOpenOffset.add(flapTopMesh, flapFrontDrop, flapClasp);

    mountSurfaceDecal('pouch_patch_decal', flapFrontDrop, matPatchDecal, [L.pouchD * 0.80, L.pouchH * 0.36], {
        face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: flapOpenOffset
    });

    // Tactical Chemical Glow-Stick / IFF Beacon on Pouch Front-Outer Edge
    const beaconGroup = markNamedPart(makeGroup('tactical_iff_beacon'));
    beaconGroup.position.set(L.pouchW * 0.36, 0.004 * S, L.pouchD * 0.55);
    const beaconCore = makeMesh(
        'beacon_glow_tube',
        makeLatheProfile([
            [0, -L.beaconH * 0.42],
            [L.rBeacon, -L.beaconH * 0.42],
            [L.rBeacon, L.beaconH * 0.42],
            [0, L.beaconH * 0.42]
        ], 12),
        matBeacon,
        false
    );
    const beaconCapTop = makeMesh('beacon_cap_top', new THREE.CylinderGeometry(L.rBeacon * 1.15, L.rBeacon * 1.15, 0.018 * S, 10), matRubber);
    beaconCapTop.position.set(0, L.beaconH * 0.44, 0);
    const beaconCapBot = makeMesh('beacon_cap_bot', new THREE.CylinderGeometry(L.rBeacon * 1.15, L.rBeacon * 1.15, 0.016 * S, 10), matRubber);
    beaconCapBot.position.set(0, -L.beaconH * 0.44, 0);
    const beaconClip = makeMesh('beacon_clip_loop', makeRoundedBox(0.022 * S, 0.022 * S, 0.026 * S, 0.005 * S, 2, 2.3), matRubber);
    beaconClip.position.set(-0.006 * S, 0, -0.012 * S);
    beaconGroup.add(beaconCore, beaconCapTop, beaconCapBot, beaconClip);
    pouchBase.add(beaconGroup);
    animGroup.add(pouchBase);

    // Right-Side Asymmetric Quick-Draw 4-Shell Caddy + Brass Carabiner (-X)
    const rightSidePt = evalBeltPoint(-Math.PI * 0.50, L.beltThick * 0.35, 0);
    const caddyPivot = markNamedPart(mountPivotAtLocal('caddy_swivel_pivot', animGroup, [rightSidePt.pos[0], rightSidePt.pos[1], rightSidePt.pos[2]], {
        role: 'caddy_swivel', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-15, 15] }
    }));
    const caddyPlate = makeMesh(
        'quickdraw_caddy_plate',
        makeRoundedBox(0.020 * S, L.beltH * 0.94, 0.132 * S, 0.006 * S, 2, 2.4),
        matBuckle
    );
    caddyPlate.position.set(-0.014 * S, 0, 0);
    caddyPivot.add(caddyPlate);

    for (let i = 0; i < 4; i++) {
        const dz = (-0.045 + i * 0.030) * S;
        buildShotgunShell(`caddy_shell_${i}`, caddyPivot, [-0.028 * S, 0.004 * S, dz], [0, -Math.PI * 0.5, (rand() - 0.5) * 0.04], false);
        const clip = makeMesh(`caddy_clip_${i}`, makeRoundedBox(0.024 * S, 0.020 * S, 0.024 * S, 0.004 * S, 2, 2.3), matBrass);
        clip.position.set(-0.024 * S, -0.008 * S, dz);
        caddyPivot.add(clip);
    }

    // Hanging Brass D-Ring & Tactical Carabiner on Rear-Right Hip
    const dRingPt = evalBeltPoint(-Math.PI * 0.70, L.beltThick * 0.42, -L.beltH * 0.42);
    const carabinerGrp = markNamedPart(makeGroup('tactical_carabiner'));
    carabinerGrp.position.set(dRingPt.pos[0], dRingPt.pos[1], dRingPt.pos[2]);
    carabinerGrp.rotation.y = dRingPt.yaw;
    const dRingMount = makeMesh('dring_strap_tab', makeRoundedBox(0.026 * S, 0.034 * S, 0.014 * S, 0.004 * S, 2, 2.3), matLeather);
    dRingMount.position.set(0, 0.014 * S, -0.004 * S);
    const carabinerLoop = makeMesh(
        'carabiner_body',
        makeTaperedTube([
            [-0.014 * S, 0, 0.004 * S],
            [0.014 * S, 0, 0.004 * S],
            [0.018 * S, -0.028 * S, 0.008 * S],
            [0, -0.048 * S, 0.008 * S],
            [-0.018 * S, -0.028 * S, 0.008 * S]
        ], 0.0048 * S, 20, 8, { closed: true }),
        matBrass
    );
    carabinerGrp.add(dRingMount, carabinerLoop);
    animGroup.add(carabinerGrp);

    // Rear Lumbar MOLLE Reinforcement Panel (-Z)
    const lumbarPanel = markNamedPart(makeMesh(
        'rear_lumbar_panel',
        makeRoundedBox(0.185 * S, L.beltH * 1.18, 0.022 * S, 0.007 * S, 2, 2.4),
        matLeather
    ));
    lumbarPanel.position.set(0, 0, -(L.rz + L.beltThick * 0.34));
    animGroup.add(lumbarPanel);

    for (const [mIdx, sy] of [-1, 1].entries()) {
        const molleBar = makeMesh(
            `rear_molle_strap_${mIdx}`,
            makeRoundedBox(0.168 * S, 0.018 * S, 0.012 * S, 0.004 * S, 2, 2.3),
            matWebbing
        );
        molleBar.position.set(0, sy * (L.beltH * 0.34), -(L.rz + L.beltThick * 0.72));
        animGroup.add(molleBar);
    }

    // Perimeter 12-Gauge Shotgun Shells Distributed Across Front-Left, Front-Right & Rear Arcs
    const frontPerSide = Math.max(2, Math.floor(shellCount * 0.25));
    const rearCount = Math.max(4, shellCount - frontPerSide * 2);
    const shellAngles = [];

    for (let i = 0; i < frontPerSide; i++) {
        const t = frontPerSide === 1 ? 0.5 : i / (frontPerSide - 1);
        const deg = 24 + t * 34;
        shellAngles.push((deg * Math.PI) / 180);
        shellAngles.push((-deg * Math.PI) / 180);
    }
    for (let i = 0; i < rearCount; i++) {
        const t = rearCount === 1 ? 0.5 : i / (rearCount - 1);
        const deg = 138 + t * 84;
        shellAngles.push((deg * Math.PI) / 180);
    }

    for (let i = 0; i < shellAngles.length; i++) {
        const pt = evalBeltPoint(shellAngles[i], L.beltThick * 0.48 + L.rShell * 0.82, 0.006 * S);
        const microTiltZ = (rand() - 0.5) * 0.055;
        buildShotgunShell(`belt_shell_${i}`, animGroup, pt.pos, [0, pt.yaw, microTiltZ], true);
    }

    // Optional Cross-Chest Bandolier Harness (hasBandolier structure knob)
    if (hasBandolier) {
        const bandolierGroup = markNamedPart(makeGroup('cross_chest_bandolier'));
        const frontAnchor = evalBeltPoint(0.56, L.beltThick * 0.35, L.beltH * 0.42).pos;
        const rearAnchor = evalBeltPoint(-2.48, L.beltThick * 0.35, L.beltH * 0.42).pos;

        const strapPts = [
            frontAnchor,
            [L.rx * 0.52, 0.14 * S, L.rz * 1.04],
            [0.01 * S, 0.28 * S, L.rz * 1.06],
            [-L.rx * 0.56, 0.42 * S, L.rz * 0.58],
            [-L.rx * 0.72, 0.46 * S, 0.0],
            [-L.rx * 0.62, 0.38 * S, -L.rz * 0.76],
            [-L.rx * 0.56, 0.18 * S, -L.rz * 1.02],
            rearAnchor
        ];
        const bandolierStrap = makeMesh(
            'bandolier_chest_strap',
            makeTaperedTube(strapPts, 0.0085 * S, 36, 8, {
                profile: 'strap', aspect: 3.8, widthHint: [1, 0, 0]
            }),
            matWebbing
        );
        bandolierGroup.add(bandolierStrap);

        for (const [aIdx, anchor] of [frontAnchor, rearAnchor].entries()) {
            const swivelMount = makeMesh(`bandolier_anchor_${aIdx}`, makeRoundedBox(0.032 * S, 0.028 * S, 0.020 * S, 0.005 * S, 2, 2.3), matBrass);
            swivelMount.position.set(anchor[0], anchor[1], anchor[2]);
            bandolierGroup.add(swivelMount);
        }

        // 4 Quick-Access Chest Shells on Front Diagonal Bandolier Span
        for (let i = 0; i < 4; i++) {
            const u = 0.20 + i * 0.20;
            const bx = frontAnchor[0] * (1 - u) + (-L.rx * 0.56) * u;
            const by = (0.11 + u * 0.27) * S;
            const bz = L.rz * (1.06 - u * 0.16) + L.rShell * 0.75;
            buildShotgunShell(`bandolier_shell_${i}`, bandolierGroup, [bx, by, bz], [0.12, -0.18, 0.58], true);
        }

        const sliderBuckle = makeMesh('bandolier_slider_buckle', makeRoundedBox(0.048 * S, 0.036 * S, 0.018 * S, 0.005 * S, 2, 2.4), matBuckle);
        sliderBuckle.position.set(-L.rx * 0.60, 0.24 * S, -L.rz * 0.98);
        sliderBuckle.rotation.z = -0.35;
        bandolierGroup.add(sliderBuckle);
        animGroup.add(bandolierGroup);
    }

    // Standard Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'ammo_quiver' });
    const drawPt = evalBeltPoint(0.62, L.beltThick * 0.5 + L.rShell, L.shellH * 0.5);
    addSocket('shell_draw_l', animGroup, drawPt.pos, [0, drawPt.yaw, 0], { accepts: ['projectile'] });
    addSocket('pouch_interior', pouchBase, [0, L.pouchH * 0.12, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addCollider({
        name: 'col_belt_front', type: 'box', parentNode: animGroup,
        center: [0, 0, L.rz * 0.55], halfExtents: [L.rx * 1.06, L.beltH * 0.72, L.rz * 0.58], layer: 'equipment'
    });
    addCollider({
        name: 'col_belt_back', type: 'box', parentNode: animGroup,
        center: [0, 0, -L.rz * 0.55], halfExtents: [L.rx * 1.06, L.beltH * 0.72, L.rz * 0.58], layer: 'equipment'
    });
    addCollider({
        name: 'col_side_pouch', type: 'box', parentNode: pouchBase,
        center: [0, 0, 0], halfExtents: [L.pouchW * 0.62, L.pouchH * 0.60, L.pouchD * 0.62], layer: 'equipment'
    });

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