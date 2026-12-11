// Asset: giant_spotted_ladybug | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-Chibi Giant Spotted Ladybug | 6 Articulated Hexapod Legs + Twin Lifting Elytra + Translucent Veined Hindwings
// Rig: quadruped_creature (multiped insects_micro) | Sockets: rider_seat, head_top, mouth_fx, saddlebag_l/r

export const meta = {
    id: 'giant_spotted_ladybug',
    name: 'Giant Spotted Ladybug',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets', 'wing_spread_articulation'],
    sceneTags: ['insect', 'ladybug', 'beetle', 'hexapod', 'giant', 'creature', 'nature'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'scarlet_classic', options: ['scarlet_classic', 'sunburst_amber', 'jade_scarab'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shellDome: { type: 'number', group: 'proportion', default: 1.0, min: 0.86, max: 1.16, step: 0.06 },
        wingSpread: { type: 'number', group: 'structure', default: 0.12, min: 0.0, max: 1.0, step: 0.1 },
        spotPattern: { type: 'select', group: 'structure', default: 'seven_spot', options: ['five_spot', 'seven_spot', 'eleven_spot'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Scarlet Seven-Spot',
            values: { colorway: 'scarlet_classic', accentColor: '', shellDome: 1.0, wingSpread: 0.12, spotPattern: 'seven_spot', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Sealed Garden Beetle',
            values: { colorway: 'scarlet_classic', accentColor: '', shellDome: 0.86, wingSpread: 0.0, spotPattern: 'five_spot', nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Giant Flight Empress',
            values: { colorway: 'scarlet_classic', accentColor: '#FF9E2C', shellDome: 1.16, wingSpread: 0.85, spotPattern: 'eleven_spot', nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Bioluminescent Jade Beetle',
            values: { colorway: 'jade_scarab', accentColor: '#00E5FF', shellDome: 1.04, wingSpread: 0.45, spotPattern: 'seven_spot', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sunburst Amber Glider',
            values: { colorway: 'sunburst_amber', accentColor: '#FF9E2C', shellDome: 0.94, wingSpread: 0.95, spotPattern: 'five_spot', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['giant_dewdrop_clover', 'beetle_saddle_harness', 'forest_mushroom_arch', 'glowing_firefly_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildStylizedEye,
        buildMechanicalLeg, makeLoftSurface, makeLatheProfile, makeTaperedTube,
        makeRoundedBox, makeBeveledExtrude, makeSmoothBlob, makeCurvedPatch,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['scarlet_classic', 'sunburst_amber', 'jade_scarab'], 'scarlet_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shellDome = clamp(options.shellDome, 0.86, 1.16, 1.0);
    const wingSpread = clamp(options.wingSpread, 0.0, 1.0, 0.12);
    const spotPattern = pick(options.spotPattern, ['five_spot', 'seven_spot', 'eleven_spot'], 'seven_spot');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.82, 1.22, 1.0);

    setAppliedOptions({ colorway, accentColor, shellDome, wingSpread, spotPattern, nightMode, scale: S });

    const PALETTES = {
        scarlet_classic: {
            elytra: '#D62828', chitin: '#22262E', spot: '#17191F', cream: '#FFF5E1',
            belly: '#3D302A', trim: '#D4A24C', leaf: '#4E9A44', wing: '#E8D7B4', glow: '#FF9E2C', iris: '#D48A28'
        },
        sunburst_amber: {
            elytra: '#E87A1E', chitin: '#2A221E', spot: '#1C1614', cream: '#FFF6E5',
            belly: '#473426', trim: '#E6B84C', leaf: '#56A846', wing: '#F0DFB8', glow: '#FFD166', iris: '#3B8C5A'
        },
        jade_scarab: {
            elytra: '#1E8C62', chitin: '#1E252D', spot: '#141920', cream: '#E8F7EE',
            belly: '#283635', trim: '#C8A85A', leaf: '#62B85E', wing: '#BFECE0', glow: '#00E5FF', iris: '#00C8E8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.scarlet_classic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        shellDome,
        wingSpread,
        hipY: 0.34 * S,
        bodyLen: 1.18 * S,
        halfL: 0.59 * S,
        bodyRx: 0.44 * S,
        bodyRy: 0.25 * S * (0.92 + 0.08 * shellDome),
        elytronLen: 1.04 * S,
        elytronW: 0.50 * S,
        elytronH: 0.44 * S * shellDome,
        elytronThick: 0.028 * S,
        elytronHingeZ: 0.36 * S,
        pronotumZ: 0.48 * S,
        pronotumW: 0.52 * S,
        pronotumH: 0.26 * S,
        pronotumD: 0.30 * S,
        headZ: 0.63 * S,
        headLen: 0.28 * S,
        headW: 0.32 * S,
        headH: 0.23 * S,
        legFrontZ: 0.32 * S,
        legMidZ: 0.04 * S,
        legRearZ: -0.26 * S,
        hasHindwings: wingSpread >= 0.25 ? 1 : 0
    });

    const matElytra = makeMat('mat_ladybug_elytra', 'primary_surface', {
        color: pal.elytra, roughness: 0.18, metalness: 0.04,
        clearcoat: 0.85, clearcoatRoughness: 0.12, hdrClearcoat: 0.95, aoMode: 'warm'
    });
    const matChitin = makeMat('mat_ladybug_chitin', 'secondary_trim', {
        color: pal.chitin, roughness: 0.36, metalness: 0.08, microKind: 'scales'
    });
    const matSpot = makeMat('mat_ladybug_spot', 'secondary_trim', {
        color: pal.spot, roughness: 0.16, metalness: 0.06, clearcoat: 0.72, clearcoatRoughness: 0.14
    });
    const matCream = makeMat('mat_ladybug_cream', 'organic_skin', {
        color: pal.cream, roughness: 0.44, metalness: 0.02, aoMode: 'warm'
    });
    const matBelly = makeMat('mat_ladybug_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.62, metalness: 0.05, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matTrim = makeMat('mat_ladybug_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.50, hdrMetalness: 0.82
    });
    const matLeaf = makeMat('mat_ladybug_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.78, metalness: 0.02, aoMode: 'warm'
    });
    const matWing = makeMat('mat_ladybug_hindwing', 'glass_clear', {
        color: pal.wing, roughness: 0.14, metalness: 0.06,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_ladybug_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.scarlet_classic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ladybug_elytra) matByName.mat_ladybug_elytra.color.set(p.elytra);
        if (matByName.mat_ladybug_chitin) matByName.mat_ladybug_chitin.color.set(p.chitin);
        if (matByName.mat_ladybug_spot) matByName.mat_ladybug_spot.color.set(p.spot);
        if (matByName.mat_ladybug_cream) matByName.mat_ladybug_cream.color.set(p.cream);
        if (matByName.mat_ladybug_belly) matByName.mat_ladybug_belly.color.set(p.belly);
        if (matByName.mat_ladybug_trim) matByName.mat_ladybug_trim.color.set(p.trim);
        if (matByName.mat_ladybug_leaf) matByName.mat_ladybug_leaf.color.set(p.leaf);
        if (matByName.mat_ladybug_hindwing) matByName.mat_ladybug_hindwing.color.set(p.wing);
        if (matByName.mat_ladybug_glow) {
            matByName.mat_ladybug_glow.color.set(g);
            setDayEmissive(matByName.mat_ladybug_glow, g, 0.15);
            setNightEmissive(matByName.mat_ladybug_glow, g, 1.45);
        }
    });

    // ---- 1. Body Root & Segmented Chitinous Abdomen ----
    const bodyPivot = markNamedPart(mountPivotAtLocal('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-35, 35], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.bodyRx, L.bodyRy, 0.98, 0.86, 0.025 * S, {
        proportionMode: 'chibi_steed', dorsalRidge: 0.02, sternalKeel: 0.06, bellyFlat: 0.42
    });
    const abdomenMesh = markNamedPart(makeMesh('ladybug_abdomen', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matChitin));
    bodyPivot.add(abdomenMesh);

    // Ventral sternite plates & dorsal abdominal tergites (visible when elytra open)
    for (let i = 0; i < 5; i++) {
        const u = i / 4;
        const zSeg = -L.halfL * 0.66 + u * (L.halfL * 1.24);
        const sl = torsoSpec.evalAtZ(zSeg);
        const plateW = sl.rx * 1.48;
        const plateGeo = makeCurvedPatch(plateW, 0.155 * S, 0.018 * S, 1.35 / Math.max(0.25, plateW), 0.35, { segX: 6, segY: 3, oval: 0.55 });
        const sternite = makeMesh(`abdomen_sternite_${i + 1}`, plateGeo, matBelly);
        sternite.position.set(0, sl.botY + 0.012 * S, zSeg);
        sternite.rotation.set(Math.PI * 0.5, 0, 0);
        bodyPivot.add(sternite);

        const tergiteW = sl.rx * 1.44;
        const tergiteGeo = makeCurvedPatch(tergiteW, 0.145 * S, 0.016 * S, 1.55 / Math.max(0.25, tergiteW), 0.28, { segX: 6, segY: 3, oval: 0.5 });
        const tergite = makeMesh(`abdomen_tergite_${i + 1}`, tergiteGeo, matBelly);
        tergite.position.set(0, sl.topY - 0.014 * S, zSeg);
        tergite.rotation.set(-Math.PI * 0.5, 0, 0);
        bodyPivot.add(tergite);
    }

    // ---- 2. Pronotum Shield, Twin Cream Cheek Patches & Scutellum ----
    const sPron = torsoSpec.evalAtZ(L.elytronHingeZ);
    const pronotumGeo = makeSmoothBlob(0.5, {
        wSeg: 18, hSeg: 14, amp: 0.012, freq: 2.2,
        scaleX: L.pronotumW * 1.08, scaleY: L.pronotumH * 1.15, scaleZ: L.pronotumD * 1.25, seed: 11
    });
    const pronotumMesh = markNamedPart(makeMesh('ladybug_pronotum', pronotumGeo, matChitin));
    pronotumMesh.position.set(0, sPron.cy + 0.065 * S, L.pronotumZ - 0.03 * S);
    pronotumMesh.rotation.set(0.26, 0, 0);
    bodyPivot.add(pronotumMesh);

    const collarTrimGeo = makeRoundedBox(L.pronotumW * 0.96, 0.032 * S, 0.055 * S, 0.012 * S, 2, 2.5);
    const collarTrim = makeMesh('pronotum_collar_trim', collarTrimGeo, matTrim);
    collarTrim.position.set(0, sPron.cy - 0.02 * S, L.elytronHingeZ + 0.02 * S);
    bodyPivot.add(collarTrim);

    // Classic ladybug ivory-cream pronotum lateral patches
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const patchGeo = makeSmoothBlob(0.088 * S, {
            wSeg: 12, hSeg: 10, amp: 0.008, freq: 2.0,
            scaleX: 1.05, scaleY: 0.72, scaleZ: 1.18, seed: side === 'l' ? 21 : 22
        });
        const patch = makeMesh(`pronotum_cream_${side}`, patchGeo, matCream);
        patch.position.set(sgn * L.pronotumW * 0.34, sPron.cy + 0.135 * S, L.pronotumZ + 0.015 * S);
        patch.rotation.set(0.32, sgn * 0.42, -sgn * 0.45);
        bodyPivot.add(patch);
    }

    // Triangular scutellum shield at dorsal elytra junction
    const scutPts = [
        [-0.072 * S, 0.052 * S],
        [0.072 * S, 0.052 * S],
        [0, -0.078 * S]
    ];
    const scutGeo = makeBeveledExtrude(scutPts, 0.032 * S, 0.008 * S, { axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2 });
    const scutMesh = markNamedPart(makeMesh('ladybug_scutellum', scutGeo, matSpot));
    scutMesh.position.set(0, sPron.topY + 0.026 * S, L.elytronHingeZ - 0.025 * S);
    scutMesh.rotation.set(0.18, 0, 0);
    bodyPivot.add(scutMesh);

    // ---- 3. Hero Asymmetric Accent: Dewy Clover Leaf & Morning Dewdrop Cluster on Right Flank ----
    const cloverGroup = makeOffsetGroup(bodyPivot, 'asymmetric_clover_accent', {
        rot: [0.14, -0.35, 0.38],
        pos: [-L.pronotumW * 0.44, sPron.cy + 0.105 * S, L.elytronHingeZ + 0.065 * S]
    });
    const leafStemGeo = makeTaperedTube([[0, -0.02 * S, 0], [-0.035 * S, 0.015 * S, -0.02 * S], [-0.075 * S, 0.035 * S, -0.04 * S]], [0.010 * S, 0.008 * S, 0.006 * S], 8, 8);
    cloverGroup.add(makeMesh('clover_stem', leafStemGeo, matLeaf));
    const leafAngles = [-0.62, 0.0, 0.62];
    for (let i = 0; i < leafAngles.length; i++) {
        const ang = leafAngles[i];
        const lGeo = makeSmoothBlob(0.052 * S, { wSeg: 10, hSeg: 8, amp: 0.01, freq: 2.5, scaleX: 1.15, scaleY: 0.24, scaleZ: 1.35, seed: 30 + i });
        const leaflet = makeMesh(`clover_leaflet_${i + 1}`, lGeo, matLeaf);
        leaflet.position.set(-0.072 * S + Math.cos(ang + Math.PI) * 0.048 * S, 0.042 * S + i * 0.004 * S, -0.038 * S + Math.sin(ang) * 0.048 * S);
        leaflet.rotation.set(0.15, -ang, 0.22);
        cloverGroup.add(leaflet);
    }
    const dewSpecs = [
        { pos: [-0.095 * S, 0.056 * S, -0.022 * S], rDew: 0.022 * S },
        { pos: [-0.064 * S, 0.054 * S, -0.058 * S], rDew: 0.015 * S }
    ];
    for (let i = 0; i < dewSpecs.length; i++) {
        const dSpec = dewSpecs[i];
        const dewGeo = makeSmoothBlob(dSpec.rDew, { wSeg: 10, hSeg: 8, amp: 0.004, freq: 2.0, scaleX: 1.0, scaleY: 0.76, scaleZ: 1.0, seed: 40 + i });
        const dew = makeMesh(`morning_dewdrop_${i + 1}`, dewGeo, matGlow);
        dew.position.set(...dSpec.pos);
        cloverGroup.add(dew);
    }

    // ---- 4. Articulated Glossy Twin Elytra (Domed Double-Walled Carapace + 3D Inlaid Spots) ----
    const evalElytronProfile = (t) => {
        // t = 0 at posterior tail tip, t = 1 at anterior pronotum hinge
        const archW = Math.sin(Math.pow(t, 0.72) * Math.PI * 0.88 + 0.18);
        const w = L.elytronW * Math.max(0.08, archW);
        const archH = Math.sin(Math.pow(t, 0.68) * Math.PI * 0.86 + 0.14);
        const hTop = L.elytronH * Math.max(0.06, archH);
        const yRim = -0.14 * S * Math.sin(t * Math.PI * 0.9);
        const z = -L.elytronLen * (1 - t);
        return { w, hTop, yRim, z };
    };

    const evalElytronSurface = (side, t, phi) => {
        // phi in [0, 1]: 0 = dorsal midline seam, 1 = outer lateral epipleuron rim
        const sgn = side === 'l' ? 1 : -1;
        const { w, hTop, yRim, z } = evalElytronProfile(t);
        const innerGap = 0.009 * S;
        const ang = phi * Math.PI * 0.52;
        const x = sgn * (innerGap + (w - innerGap) * Math.sin(ang));
        const y = yRim + (hTop - yRim) * Math.cos(ang);
        const nx = sgn * Math.sin(ang) * Math.max(0.35, hTop / Math.max(0.05, w));
        const ny = Math.cos(ang);
        const nz = (0.52 - t) * 0.65;
        const nLen = Math.hypot(nx, ny, nz) || 1;
        return { pos: [x, y, z], normal: [nx / nLen, ny / nLen, nz / nLen] };
    };

    const buildElytronShellGeo = (side) => {
        const sgn = side === 'l' ? 1 : -1;
        const steps = 11;
        const arcPts = 9;
        const pathPoints = [];
        const stations = [];
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const { w, hTop, yRim, z } = evalElytronProfile(t);
            const thick = L.elytronThick * (0.65 + 0.35 * Math.sin(t * Math.PI));
            const innerGap = 0.009 * S;
            pathPoints.push([0, 0, z]);

            const outerArc = [];
            const innerArc = [];
            for (let j = 0; j <= arcPts; j++) {
                const phi = j / arcPts;
                const ang = phi * Math.PI * 0.52;
                const ox = sgn * (innerGap + (w - innerGap) * Math.sin(ang));
                const oy = yRim + (hTop - yRim) * Math.cos(ang);
                outerArc.push([ox, oy]);

                const iw = Math.max(innerGap + 0.012 * S, w - thick);
                const ih = Math.max(yRim + 0.012 * S, hTop - thick);
                const ix = sgn * (innerGap + (iw - innerGap) * Math.sin(ang));
                const iy = yRim + (ih - yRim) * Math.cos(ang);
                innerArc.push([ix, iy]);
            }

            // Enforce strictly CCW winding in 2D (X, Y) for +Z tangent so normals point outward on both sides
            const profile = [];
            if (sgn > 0) {
                for (let j = 0; j <= arcPts; j++) profile.push(innerArc[j]);
                for (let j = arcPts; j >= 0; j--) profile.push(outerArc[j]);
            } else {
                for (let j = 0; j <= arcPts; j++) profile.push(outerArc[j]);
                for (let j = arcPts; j >= 0; j--) profile.push(innerArc[j]);
            }
            stations.push({ t, profile, scaleX: 1, scaleY: 1 });
        }
        return makeLoftSurface(pathPoints, stations, {
            tubularSeg: 18, radialSeg: 20, closed: false,
            normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
        });
    };

    const SPOT_LAYOUTS = {
        five_spot: [
            { t: 0.74, phi: 0.16, rSpot: 0.068 * S },
            { t: 0.46, phi: 0.46, rSpot: 0.088 * S },
            { t: 0.24, phi: 0.30, rSpot: 0.062 * S }
        ],
        seven_spot: [
            { t: 0.78, phi: 0.14, rSpot: 0.064 * S },
            { t: 0.60, phi: 0.62, rSpot: 0.078 * S },
            { t: 0.42, phi: 0.32, rSpot: 0.086 * S },
            { t: 0.22, phi: 0.48, rSpot: 0.066 * S }
        ],
        eleven_spot: [
            { t: 0.80, phi: 0.14, rSpot: 0.056 * S },
            { t: 0.70, phi: 0.56, rSpot: 0.064 * S },
            { t: 0.54, phi: 0.28, rSpot: 0.074 * S },
            { t: 0.48, phi: 0.72, rSpot: 0.062 * S },
            { t: 0.32, phi: 0.46, rSpot: 0.070 * S },
            { t: 0.18, phi: 0.28, rSpot: 0.054 * S }
        ]
    };
    const spotList = SPOT_LAYOUTS[spotPattern] || SPOT_LAYOUTS.seven_spot;
    const upVec = new THREE.Vector3(0, 1, 0);
    const tmpNormal = new THREE.Vector3();
    const tmpQuat = new THREE.Quaternion();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const elytronPivot = markNamedPart(mountPivotAtLocal(`elytron_${side}_pivot`, bodyPivot, [sgn * 0.048 * S, sPron.topY - 0.015 * S, L.elytronHingeZ], {
            role: 'wing_shell_hinge', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: {
                x: [-55, 4],
                y: sgn > 0 ? [-4, 48] : [-48, 4],
                z: sgn > 0 ? [-4, 38] : [-38, 4]
            }
        }));
        const elytronOffset = makeOffsetGroup(elytronPivot, `elytron_${side}_spread_offset`, {
            rot: [-L.wingSpread * 0.58, sgn * L.wingSpread * 0.44, sgn * L.wingSpread * 0.34],
            pos: [0, 0, 0]
        });

        const shellMesh = markNamedPart(makeMesh(`elytron_shell_${side}`, buildElytronShellGeo(side), matElytra));
        elytronOffset.add(shellMesh);

        // Dark chitin epipleuron outer margin trim along the lateral edge of each elytron
        const rimPts = [];
        const rimRadii = [];
        for (let i = 0; i <= 8; i++) {
            const t = 0.06 + (i / 8) * 0.90;
            const pt = evalElytronSurface(side, t, 0.99);
            rimPts.push(pt.pos);
            rimRadii.push((0.013 + 0.005 * Math.sin((i / 8) * Math.PI)) * S);
        }
        const rimMesh = makeMesh(`elytron_rim_${side}`, makeTaperedTube(rimPts, rimRadii, 12, 6), matChitin);
        elytronOffset.add(rimMesh);

        // Sculpted 3D glossy obsidian spots conforming cleanly to the domed carapace
        for (let k = 0; k < spotList.length; k++) {
            const sp = spotList[k];
            const surf = evalElytronSurface(side, sp.t, sp.phi);
            const rS = sp.rSpot;
            const spotGeo = makeLatheProfile([
                [0, -0.008 * S],
                [rS * 0.96, -0.006 * S],
                [rS, 0.002 * S],
                [rS * 0.78, 0.010 * S],
                [rS * 0.35, 0.013 * S],
                [0, 0.014 * S]
            ], 14);
            const spotMesh = makeMesh(`elytron_spot_${side}_${k + 1}`, spotGeo, matSpot);
            spotMesh.position.set(
                surf.pos[0] + surf.normal[0] * 0.002 * S,
                surf.pos[1] + surf.normal[1] * 0.002 * S,
                surf.pos[2] + surf.normal[2] * 0.002 * S
            );
            tmpNormal.set(surf.normal[0], surf.normal[1], surf.normal[2]).normalize();
            tmpQuat.setFromUnitVectors(upVec, tmpNormal);
            spotMesh.quaternion.copy(tmpQuat);
            elytronOffset.add(spotMesh);
        }

        // ---- 5. Articulated Translucent Veined Hindwings (Deployed when wingSpread >= 0.25) ----
        if (L.hasHindwings) {
            const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${side}_pivot`, bodyPivot, [sgn * 0.085 * S, sPron.topY - 0.048 * S, L.elytronHingeZ - 0.06 * S], {
                role: 'wing_flap', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'],
                limitsDeg: {
                    x: [-25, 25],
                    y: sgn > 0 ? [-15, 50] : [-50, 15],
                    z: sgn > 0 ? [-40, 45] : [-45, 40]
                }
            }));
            const deployRatio = clamp((L.wingSpread - 0.20) / 0.80, 0.15, 1.0, 0.5);
            const wingOffset = makeOffsetGroup(wingPivot, `wing_${side}_deploy_offset`, {
                rot: [-0.08 * deployRatio, sgn * (-0.28 + 0.55 * deployRatio), sgn * (0.14 + 0.16 * deployRatio)],
                pos: [0, 0, 0]
            });

            const wSpan = (0.78 + 0.26 * deployRatio) * S;
            const wChord = 0.34 * S;
            const membraneGeo = makeCurvedPatch(wSpan, wChord, 0.005 * S, 0.35 / Math.max(0.4, wSpan), 0.55, { segX: 8, segY: 5, oval: 0.78 });
            const membraneMesh = markNamedPart(makeMesh(`hindwing_membrane_${side}`, membraneGeo, matWing, false));
            membraneMesh.position.set(sgn * wSpan * 0.48, 0.01 * S, -wChord * 0.44);
            membraneMesh.rotation.set(-Math.PI * 0.5, 0, sgn * -0.14);
            wingOffset.add(membraneMesh);

            const veinConfigs = [
                [[0, 0, 0], [sgn * wSpan * 0.46, 0.025 * S, -0.02 * S], [sgn * wSpan * 0.94, 0.010 * S, -0.09 * S]],
                [[0, 0, -0.02 * S], [sgn * wSpan * 0.42, 0.016 * S, -0.11 * S], [sgn * wSpan * 0.82, -0.004 * S, -0.22 * S]],
                [[0, 0, -0.04 * S], [sgn * wSpan * 0.30, 0.008 * S, -0.19 * S], [sgn * wSpan * 0.58, -0.010 * S, -0.31 * S]]
            ];
            for (let v = 0; v < veinConfigs.length; v++) {
                const vGeo = makeTaperedTube(veinConfigs[v], [0.011 * S, 0.007 * S, 0.004 * S], 8, 6);
                wingOffset.add(makeMesh(`hindwing_vein_${side}_${v + 1}`, vGeo, matChitin));
            }
        }
    }

    // ---- 6. Neck, Expressive Vinyl-Chibi Insect Head, Eyes, Mandibles & Clubbed Antennae ----
    const neckPivot = markNamedPart(mountPivotAtLocal('neck_pivot', bodyPivot, [0, sPron.cy + 0.015 * S, L.pronotumZ + 0.07 * S], {
        role: 'neck_look', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 22], y: [-30, 30], z: [-15, 15] }
    }));
    const neckBridgeGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.005, freq: 2.0, scaleX: 1.25, scaleY: 0.88, scaleZ: 1.15, seed: 51 });
    neckPivot.add(makeMesh('ladybug_neck_bridge', neckBridgeGeo, matChitin));

    const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', neckPivot, [0, -0.01 * S, 0.075 * S], {
        role: 'head_look', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 28], y: [-38, 38], z: [-18, 18] }
    }));
    const headOffset = makeOffsetGroup(headPivot, 'head_pitch_offset', { rot: [0.22, 0, 0], pos: [0, 0, 0] });

    const headSpec = {
        headProfile: 'arthropod_insect',
        headLen: L.headLen,
        craniumW: L.headW,
        craniumH: L.headH,
        snoutW: L.headW * 0.62,
        snoutH: L.headH * 0.50,
        snoutDrop: 0.018 * S,
        browRidge: 0.012 * S
    };
    const headMesh = markNamedPart(makeMesh('ladybug_head', makeCreatureHeadLoft(headSpec), matChitin));
    headOffset.add(headMesh);

    // Expressive glossy compound eyes + twin ivory clypeus spots
    const rEye = 0.064 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeRes = buildStylizedEye(`ladybug_eye_${side}`, {
            radius: rEye, irisColor: pal.iris, scleraColor: '#161A22',
            pupilShape: 'round', highlightStyle: 'anime_dual', depthScale: 0.82,
            showLash: false, showEyelid: true, eyelidColor: pal.chitin
        });
        const eyePt = evalCreatureHeadPoint(headSpec, 0.58, sgn * 62, -rEye * 0.22);
        eyeRes.group.position.set(...eyePt);
        eyeRes.group.rotation.set(-0.08, sgn * 0.68, 0);
        headOffset.add(eyeRes.group);

        const browGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.004, freq: 2.0, scaleX: 1.2, scaleY: 0.58, scaleZ: 1.05, seed: side === 'l' ? 61 : 62 });
        const browMark = makeMesh(`head_cream_mark_${side}`, browGeo, matCream);
        const browPt = evalCreatureHeadPoint(headSpec, 0.62, sgn * 24, 0.004 * S);
        browMark.position.set(...browPt);
        browMark.rotation.set(0.32, sgn * 0.24, 0);
        headOffset.add(browMark);
    }

    // Articulated jaw_pivot hosting twin glossy curved mandibles + labrum
    const jawPivot = markNamedPart(mountPivotAtLocal('jaw_pivot', headOffset, [0, -L.headH * 0.26, L.headLen * 0.60], {
        role: 'jaw_open', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 32] }
    }));
    const labrumGeo = makeRoundedBox(0.095 * S, 0.036 * S, 0.068 * S, 0.014 * S, 2, 2.6);
    const labrum = makeMesh('ladybug_labrum', labrumGeo, matBelly);
    labrum.position.set(0, -0.008 * S, 0.025 * S);
    jawPivot.add(labrum);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const mandGeo = makeTaperedTube([
            [sgn * 0.044 * S, 0, 0.012 * S],
            [sgn * 0.062 * S, -0.012 * S, 0.056 * S],
            [sgn * 0.020 * S, -0.016 * S, 0.088 * S]
        ], [0.020 * S, 0.016 * S, 0.008 * S], 10, 8);
        jawPivot.add(makeMesh(`ladybug_mandible_${side}`, mandGeo, matTrim));
    }

    // Articulated clubbed antennae with bioluminescent tips
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const antRoot = evalCreatureHeadPoint(headSpec, 0.72, sgn * 34, -0.006 * S);
        const antPivot = markNamedPart(mountPivotAtLocal(`antenna_${side}_pivot`, headOffset, antRoot, {
            role: 'antenna_sway', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 25], y: [-25, 25], z: [-20, 20] }
        }));
        const asymTilt = side === 'l' ? 0.08 : -0.04;
        const antOffset = makeOffsetGroup(antPivot, `antenna_${side}_pose_offset`, {
            rot: [-0.14 + asymTilt, sgn * 0.16, sgn * 0.12], pos: [0, 0, 0]
        });
        const antPts = [
            [0, 0, 0],
            [sgn * 0.055 * S, 0.048 * S, 0.085 * S],
            [sgn * 0.115 * S, 0.082 * S, 0.165 * S],
            [sgn * 0.148 * S, 0.062 * S, 0.225 * S]
        ];
        const antGeo = makeTaperedTube(antPts, [0.015 * S, 0.012 * S, 0.011 * S, 0.022 * S], 12, 8);
        antOffset.add(makeMesh(`antenna_stalk_${side}`, antGeo, matChitin));

        const clubGeo = makeSmoothBlob(0.028 * S, { wSeg: 10, hSeg: 8, amp: 0.004, freq: 2.0, scaleX: 0.92, scaleY: 0.92, scaleZ: 1.35, seed: side === 'l' ? 71 : 72 });
        const clubMesh = makeMesh(`antenna_club_${side}`, clubGeo, matGlow);
        clubMesh.position.set(sgn * 0.155 * S, 0.058 * S, 0.238 * S);
        antOffset.add(clubMesh);
    }

    // ---- 7. Six Articulated Hexapod Insect Legs (leg_l1..3, leg_r1..3) ----
    const legSpecs = [
        { idx: 1, zCoxa: L.legFrontZ, kneeX: 0.56 * S, kneeZ: L.legFrontZ + 0.22 * S, footX: 0.64 * S, footZ: L.legFrontZ + 0.34 * S, kneeY: 0.02 * S },
        { idx: 2, zCoxa: L.legMidZ, kneeX: 0.64 * S, kneeZ: L.legMidZ - 0.02 * S, footX: 0.74 * S, footZ: L.legMidZ - 0.04 * S, kneeY: 0.04 * S },
        { idx: 3, zCoxa: L.legRearZ, kneeX: 0.58 * S, kneeZ: L.legRearZ - 0.24 * S, footX: 0.66 * S, footZ: L.legRearZ - 0.38 * S, kneeY: 0.02 * S }
    ];

    let sumFrontLeg = 0;
    let sumRearLeg = 0;
    for (const sp of legSpecs) {
        const sLeg = torsoSpec.evalAtZ(sp.zCoxa);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const prefix = `leg_${side}${sp.idx}`;
            const coxaPos = [sgn * (sLeg.rx * 0.68), sLeg.cy - sLeg.ry * 0.38, sp.zCoxa];
            const kneePos = [sgn * sp.kneeX, sp.kneeY, sp.kneeZ];
            const footPos = [sgn * sp.footX, -L.hipY + 0.028 * S, sp.footZ];

            const leg = buildMechanicalLeg(prefix, bodyPivot, {
                coxaPos, kneePos, footPos,
                includeFemurPivot: true,
                coxaAxes: ['y'],
                coxaLimitsDeg: { y: [-24, 24] },
                femurLimitsDeg: { z: [-32, 32] },
                kneeLimitsDeg: { z: [-38, 38] }
            });
            if (sp.idx === 1 && side === 'l') sumFrontLeg = leg.legLength;
            if (sp.idx === 3 && side === 'l') sumRearLeg = leg.legLength;

            // Coxa ball joint embedded in ventral thorax
            const coxaGeo = makeSmoothBlob(0.052 * S, { wSeg: 10, hSeg: 8, amp: 0.005, freq: 2.0, scaleX: 1.15, scaleY: 0.92, scaleZ: 1.0, seed: sp.idx * 10 + (sgn > 0 ? 1 : 2) });
            leg.femurHost.add(makeMesh(`${prefix}_coxa_joint`, coxaGeo, matBelly));

            // Sculpted curved chitin femur
            const fEnd = leg.femurEndLocal;
            const femurMid = [fEnd[0] * 0.5, fEnd[1] * 0.5 + 0.036 * S, fEnd[2] * 0.5];
            const femurGeo = makeTaperedTube([[0, 0, 0], femurMid, fEnd], [0.044 * S, 0.054 * S, 0.036 * S], 10, 8);
            leg.femurHost.add(makeMesh(`${prefix}_femur`, femurGeo, matChitin));

            // Amber-gold chitin knee collar
            const kneeRingGeo = makeSmoothBlob(0.042 * S, { wSeg: 10, hSeg: 8, amp: 0.004, freq: 2.0, scaleX: 1.05, scaleY: 1.05, scaleZ: 1.05, seed: 80 + sp.idx });
            const kneeRing = makeMesh(`${prefix}_knee_cap`, kneeRingGeo, matTrim);
            kneeRing.position.set(...fEnd);
            leg.femurHost.add(kneeRing);

            // Sculpted curved tibia with protective tibial spur
            const tEnd = leg.footEndLocal;
            const tibMid = [tEnd[0] * 0.52, tEnd[1] * 0.48 + 0.015 * S, tEnd[2] * 0.52];
            const tibiaGeo = makeTaperedTube([[0, 0, 0], tibMid, tEnd], [0.034 * S, 0.028 * S, 0.022 * S], 10, 8);
            leg.kneePivot.add(makeMesh(`${prefix}_tibia`, tibiaGeo, matChitin));

            // Chunky vinyl-chibi bilobed tarsus pad planted cleanly on ground
            const padGeo = makeRoundedBox(0.082 * S, 0.034 * S, 0.068 * S, 0.014 * S, 2, 2.5);
            const padMesh = makeMesh(`${prefix}_tarsus_pad`, padGeo, matBelly);
            padMesh.position.set(tEnd[0] + 0.016 * S, tEnd[1] - 0.008 * S, tEnd[2]);
            padMesh.rotation.set(0, (rand() - 0.5) * 0.06, 0);
            leg.kneePivot.add(padMesh);

            // Twin tiny tarsal claws
            for (const cSgn of [-1, 1]) {
                const clawGeo = makeTaperedTube([
                    [tEnd[0] + 0.040 * S, tEnd[1] - 0.010 * S, tEnd[2] + cSgn * 0.016 * S],
                    [tEnd[0] + 0.072 * S, tEnd[1] - 0.018 * S, tEnd[2] + cSgn * 0.026 * S]
                ], [0.011 * S, 0.005 * S], 6, 6);
                leg.kneePivot.add(makeMesh(`${prefix}_claw_${cSgn > 0 ? 'a' : 'b'}`, clawGeo, matTrim));
            }
        }
    }

    // ---- 8. Standard Sockets & Analytical Colliders ----
    const sMid = torsoSpec.evalAtZ(-0.04 * S);
    addSocket('rider_seat', bodyPivot, [0, sMid.cy + L.elytronH * 0.88, -0.04 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, L.headH * 0.52, L.headLen * 0.25], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, -0.01 * S, 0.09 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        addSocket(`saddlebag_${side}`, bodyPivot, [sgn * (L.bodyRx + 0.06 * S), sMid.cy + 0.04 * S, -0.06 * S], [0, sgn * Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addAutoCollider([abdomenMesh, pronotumMesh], { name: 'col_ladybug_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z', pad: 0.04 * S });
    addAutoCollider(headMesh, { name: 'col_ladybug_head', type: 'sphere', parentNode: headPivot, layer: 'creature', pad: 0.02 * S });
    addAutoCollider(animGroup, { name: 'col_ladybug_bounds', type: 'box', parentNode: animGroup, layer: 'creature' });

    const avgLegLen = (sumFrontLeg + sumRearLeg) * 0.5 || (0.48 * S);
    const wingSpanVal = L.hasHindwings ? (1.85 * S) : (L.elytronW * 2.1);

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(avgLegLen.toFixed(4)),
            frontLegLength: Number((sumFrontLeg || avgLegLen).toFixed(4)),
            rearLegLength: Number((sumRearLeg || avgLegLen).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.legFrontZ - L.legRearZ).toFixed(4)),
            stridePhaseCount: 6,
            wingSpan: Number(wingSpanVal.toFixed(4))
        }
    });
}